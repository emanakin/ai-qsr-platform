from fastapi import FastAPI, Header, HTTPException

app = FastAPI(title="AI QSR Platform API", version="1.0.0")

@app.get("/health")
def health():
    return {"ok": True}

@app.get("/hello")
def hello(x_tenant_slug: str = Header(default="anon")):
    return {"msg": f"Hello API tenant {x_tenant_slug}"}