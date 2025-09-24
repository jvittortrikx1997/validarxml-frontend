export type ValidateResponse = { valid: boolean; errors: string[]; raw: string };

export async function validateXmlWithDefault(xml: File) {
  const text = await xml.text();
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/validate-default`, {
    method: "POST",
    headers: { "Content-Type": "text/xml" },
    body: text,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json() as Promise<ValidateResponse>;
}
