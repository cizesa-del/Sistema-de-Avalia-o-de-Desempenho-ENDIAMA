import { redirect } from 'next/navigation'

// Mine list is in Operações – redirect there
export default function MinasPage() {
  redirect('/portal/operacoes')
}
