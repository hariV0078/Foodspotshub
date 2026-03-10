import os
import requests
from dotenv import load_dotenv
from crewai import Agent, Task, Crew, Process
from langchain.tools import tool
from langchain_google_genai import ChatGoogleGenerativeAI

# Load environment variables (for API keys, etc.)
load_dotenv()

# Google Maps API setup
GOOGLE_MAPS_API_KEY = os.getenv("GOOGLE_MAPS_API_KEY", "AIzaSyCyZYuKJc4YREy3ppZxlnODX_HL7sJlAbk")
BASE_URL = "https://maps.googleapis.com/maps/api/place/nearbysearch/json"

@tool("Fetch Restaurants")
def fetch_restaurants(location: str, radius: int = 5000, min_rating: float = 4.5, keyword: str = "indian food") -> str:
    """
    Fetches restaurant data from Google Maps API based on location.
    Args:
        location: latitude,longitude string
        radius: search radius in meters
        min_rating: minimum rating for the restaurant
        keyword: search keyword like 'indian food'
    """
    params = {
        "location": location,
        "radius": radius,
        "type": "restaurant",
        "keyword": keyword,
        "key": GOOGLE_MAPS_API_KEY,
    }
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
        
    table_header = "| Name | Rating | Address | Total Ratings | Open Now |\n|---|---|---|---|---|\n"
    table_rows = "\n".join(
        f"| {res['name']} | {res['rating']} | {res['address']} | {res['user_ratings_total']} | {res['open_now']} |"
        for res in filtered_results
    )
    return table_header + table_rows


# Initialize Gemini LLM from LangChain
# Make sure GEMINI_API_KEY is set in your .env or environment variables.
llm = ChatGoogleGenerativeAI(
    model="gemini-1.5-flash",
    verbose=True,
    temperature=0.7,
    google_api_key=os.getenv("GEMINI_API_KEY") # Ensure this is provided in .env
)

# Define FoodSpot Finder Agent
food_spot_recommender_agent = Agent(
    role="FoodSpot Finder",
    goal="Find and recommend the best food spots near a specified location based on user preferences.",
    backstory=(
        "You are an expert food spot recommendation agent. You use location data and ratings from tools "
        "to provide personalized food spot recommendations. You help users find restaurants, cafes, "
        "and food trucks near their location based on cuisine, ratings, ambiance, and other preferences."
    ),
    verbose=True,
    allow_delegation=False, # Single agent use-case, no delegation needed
    tools=[fetch_restaurants],
    llm=llm
)

# Define the Task
recommendation_task = Task(
    description=(
        "Use the 'Fetch Restaurants' tool to gather restaurants near the location '{location}'. "
        "Then, extract the data and provide at least 5 food spot recommendations based on the returned data. "
        "Include must-try dishes or highlights from each food spot, where available. "
        "Offer suggestions for nearby food spots with similar cuisines or higher ratings. "
        "Present recommendations in a well-structured markdown table for readability. "
        "Ensure all details are accurate, including operational hours. "
        "Provide tips such as best visiting times, special deals, or family-friendly options if applicable."
    ),
    expected_output="A well-formatted markdown response containing a table of restaurant recommendations, along with tips and highlights.",
    agent=food_spot_recommender_agent
)

# Define the Crew
food_crew = Crew(
    agents=[food_spot_recommender_agent],
    tasks=[recommendation_task],
    process=Process.sequential 
)

if __name__ == "__main__":
    # Example location: Coimbatore City (latitude, longitude)
    coimbatore_location = "11.0168,76.9558"
    
    print(f"Fetching recommendations for location: {coimbatore_location}...")
    
    # Kick off the crew
    result = food_crew.kickoff(inputs={'location': coimbatore_location})
    
    print("\n######################")
    print("RECOMMENDATION RESULT:")
    print("######################")
    print(result)