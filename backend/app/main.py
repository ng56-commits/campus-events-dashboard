from fastapi import FastAPI

app = FastAPI(title="Campus Club Events Dashboard API")

@app.get("/health")
def health_check():
    return {"status": "ok"}