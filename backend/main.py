import os
import requests
import json
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from crewai import Agent, Task, Crew, Process
from crewai.tools import tool
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Load environment variables
load_dotenv()

# Set dummy key if missing to avoid startup crashes in LiteLLM/CrewAI
os.environ["GEMINI_API_KEY"] = os.getenv("GEMINI_API_KEY", "dummy_key_for_startup")

app = FastAPI()

# Enable CORS for the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust this in production, e.g., ["http://localhost:3000"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- CrewAI Setup ---
GOOGLE_MAPS_API_KEY = os.getenv("GOOGLE_MAPS_API_KEY", "AIzaSyCyZYuKJc4YREy3ppZxlnODX_HL7sJlAbk")
BASE_URL = "https://maps.googleapis.com/maps/api/place/nearbysearch/json"

@tool("Fetch Restaurants")
def fetch_restaurants(location: str, radius: int = 5000, min_rating: float = 4.5, keyword: str = "indian food") -> str:
    """
    Fetches restaurant data from Google Maps API based on location.
    Args:
        location: latitude,longitude string
    """
    params = {
        "location": location,
        "radius": radius,
        "type": "restaurant",
        "keyword": keyword,
        "key": GOOGLE_MAPS_API_KEY,
    }
    logger.info(f"Fetching restaurants for location: {location}")
    response = requests.get(BASE_URL, params=params)
    results = response.json().get("results", [])
    
    # Filter by rating
    filtered_results = [
        {
            "name": res.get("name"),
            "rating": res.get("rating"),
            "address": res.get("vicinity"),
            "user_ratings_total": res.get("user_ratings_total"),
            "open_now": res.get("opening_hours", {}).get("open_now", "Unknown"),
        }
        for res in results if res.get("rating", 0) >= min_rating
    ]
    
    if not filtered_results:
        return "No restaurants found matching the criteria."
        
    return json.dumps(filtered_results)

food_spot_recommender_agent = Agent(
    role="FoodSpot Finder",
    goal="Find and recommend the best food spots near a specified location based on user preferences.",
    backstory=(
        "You are an expert food spot recommendation agent. You use location data and ratings from tools "
        "to provide personalized food spot recommendations. You help users find restaurants, cafes, "
        "and food trucks near their location."
    ),
    verbose=True,
    allow_delegation=False,
    tools=[fetch_restaurants],
    llm="gemini/gemini-1.5-flash"
)

recommendation_task_desc = (
    "Use the 'Fetch Restaurants' tool to gather restaurants near the location '{location}'. "
    "Then, extract the data and provide up to 6 food spot recommendations based on the returned data. "
    "Crucially, you MUST return the result ONLY as a valid JSON array of objects. "
    "Do not include markdown code blocks like ```json ... ```, just the raw JSON array string. "
    "Each object must have the following keys: "
    "'id' (a unique string id, e.g., '1', '2', etc.), "
    "'name' (string), "
    "'image' (string, use a generic placeholder like 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&q=80' or a real URL if available), "
    "'cuisine' (string, guess from name or default to 'Local'), "
    "'rating' (number), "
    "'address' (string). "
    "Failure to provide valid JSON array strictly will break the system. Do not write any other text."
)

recommendation_task = Task(
    description=recommendation_task_desc,
    expected_output="A raw JSON array string containing food spot recommendation objects.",
    agent=food_spot_recommender_agent
)

food_crew = Crew(
    agents=[food_spot_recommender_agent],
    tasks=[recommendation_task],
    process=Process.sequential 
)

# --- FastAPI Endpoints ---

class LocationRequest(BaseModel):
    latitude: float
    longitude: float

@app.post("/api/recommendations")
async def get_recommendations(location_req: LocationRequest):
    location_str = f"{location_req.latitude},{location_req.longitude}"
    try:
        result = food_crew.kickoff(inputs={'location': location_str})
        result_str = str(result.raw if hasattr(result, 'raw') else result)
        
        # In case the LLM wrapped it in markdown, strip it
        result_str = result_str.strip()
        if result_str.startswith("```json"):
            result_str = result_str[7:]
        if result_str.startswith("```"):
            result_str = result_str[3:]
        if result_str.endswith("```"):
            result_str = result_str[:-3]
        
        result_str = result_str.strip()
        
        recommendations = json.loads(result_str)
        return {"recommendations": recommendations}
    except Exception as e:
        logger.error(f"Error during crew execution: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
