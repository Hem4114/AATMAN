# Aatman Backend

A high-performance FastAPI server that leverages Google's Gemini AI to parse meeting notes into structured tasks.

## Features
- **AI Task Generation**: Uses `google-generativeai` to analyze unstructured text.
- **Rate Limiting**: Protected by `slowapi` to prevent API abuse.
- **Pagination**: Efficient database querying with SQLAlchemy.

## Setup
1. Create a virtual environment and install dependencies:
   ```bash
   python -m venv venv
   source venv/Scripts/activate # On Windows use `venv\Scripts\activate`
   pip install -r requirements.txt
   ```
2. Configure your environment variables:
   Create a `.env` file and add your `GEMINI_API_KEY`.
3. Run the server:
   ```bash
   uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
   ```
*(Running with `--host 0.0.0.0` exposes the API for remote usage on your local network).*
