import { casos, avisos, estados, revision } from '../../data/registro'

export function GET() {
  return Response.json({ revision, estados, casos, avisos })
}
