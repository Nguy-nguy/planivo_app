export function logMiddleware(req: Request){
    return { Response: req.method + " " + req.url + " YES"}; 
}