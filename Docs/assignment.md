AI Summary and Sentiment/Emoji Translator:

Users pastes two pages of information as input , and the app creates the summary in four line, provides the sentiment detail (positive/neutral/negative) and the highlight sentences with emojis that made it to choose the sentiment of what it is 
Tools: Cursor (can be downloaded from internet), OpenAI token 
Language: Python, Fast API, Postgres, React frontend with typescript 
Open AI token key : They can use theirs or if they want we can use ours which is <Check below>

The application should be runnable and have 

• Frontend: A clean UI with an input box and a results display.

• Backend: A lightweight API route that calls OpenAI endpoints and returns responses.

• Code Quality: Write clean, modular code (component-based if using React).
Deliverable - an app that I can paste the input and see the output
 
AZURE_OPENAI_API_KEY=<AZURE_OPENAI_API_KEY>
AZURE_OPENAI_ENDPOINT=<AZURE_OPENAI_ENDPOINT>
AZURE_OPENAI_API_VERSION=<AZURE_OPENAI_API_VERSION>
AZURE_OPENAI_DEPLOYMENT_NAME=<AZURE_OPENAI_DEPLOYMENT_NAME>
AZURE_OPENAI_MODEL_NAME=<AZURE_OPENAI_MODEL_NAME>
 
from langchain_openai import AzureChatOpenAI
 
 
 
 
llm = AzureChatOpenAI(
   deployment_name="gpt-4o-mini",  # your deployment name
   model_name="gpt-4o-mini",                 # model name
   openai_api_base="<YOUR_BASE_URL>", #deployment base url
   openai_api_version="2024-12-01-preview",
   openai_api_key="<YOUR_API_KEY>", #deployment key
   temperature=1.0,
)
 