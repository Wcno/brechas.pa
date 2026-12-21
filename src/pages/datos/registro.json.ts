import { casos, revision } from '../../data/registro'

export function GET() {
  return Response.json({ revision, casos })
}
