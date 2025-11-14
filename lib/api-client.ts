export async function getTest(){
  const res = await fetch('/api/test')
  return res.json()
}
