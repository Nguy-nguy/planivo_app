   // eslint-disable-next-line @typescript-eslint/no-explicit-any
const validate = (token: any) => {
  const valiToken = true;
  if (!valiToken || !token) {
    return false;
  }
  return true;
};

export function authMiddleware(req: Request){
    const token = req.headers.get("authorization")?.split(" ")[1];

    return {isValid: validate(token)};
}
