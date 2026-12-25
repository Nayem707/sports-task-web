import { useState, type FormEvent } from 'react'
import { useLocale } from '@/i18n/hooks/useLocale'
import { submitRecommendTalent } from '@/shared/api/notices'
import { normalizeError } from '@/shared/api/errors'
import { isBdMobile, required } from '@/shared/lib/validators'
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle'
import { Button } from '@/shared/ui/Button'
import { Alert } from '@/shared/ui/Feedback'
import { FormField, TextInput } from '@/shared/ui/FormField'
import { PageHeader } from '@/shared/ui/PageHeader'

export default function RecommendTalentPage() {
  const { t } = useLocale()
  useDocumentTitle(`${t('nav.recommendTalent')} | BKSP`)
  const [playerName, setPlayerName] = useState('')
  const [playerAge, setPlayerAge] = useState('')
  const [playerPhone, setPlayerPhone] = useState('')
  const [playerAddress, setPlayerAddress] = useState('')
  const [recommender, setRecommender] = useState('')
  const [recommenderPhone, setRecommenderPhone] = useState('')
  const [recommenderAddress, setRecommenderAddress] = useState('')
  const [error, setError] = useState<'form.required' | 'form.invalidMobile' | 'api' | null>(null)
  const [apiError, setApiError] = useState<string | null>(null)
  const [ticketId, setTicketId] = useState<string | null>(null)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    setApiError(null)
    setTicketId(null)
    if (
      required(playerName, true) ||
      required(playerAge, true) ||
      required(playerPhone, true) ||
      required(playerAddress, true) ||
      required(recommender, true) ||
      required(recommenderPhone, true) ||
      required(recommenderAddress, true)
    ) {
      setError('form.required')
      return
    }
    if (!isBdMobile(playerPhone) || !isBdMobile(recommenderPhone)) {
      setError('form.invalidMobile')
      return
    }
    try {
      const result = await submitRecommendTalent({
        playerName,
        playerAge,
        playerPhone,
        playerAddress,
        recommender,
        recommenderPhone,
        recommenderAddress,
      })
      setTicketId(result.ticketId)
    } catch (err) {
      setError('api')
      setApiError(normalizeError(err).message)
    }
  }

  return (
    <div className="container-page max-w-2xl py-10">
      <PageHeader title={t('pages.talentTitle')} lead={t('pages.talentLead')} />
      <form className="space-y-4 rounded-2xl border border-line bg-white p-5" onSubmit={(event) => void onSubmit(event)}>
        {error && error !== 'api' ? <Alert tone="danger">{t(error)}</Alert> : null}
        {error === 'api' && apiError ? <Alert tone="danger">{apiError}</Alert> : null}
        {ticketId ? <Alert tone="success">{t('pages.ticket', { id: ticketId })}</Alert> : null}
        <FormField id="player-name" label={t('pages.playerName')} required>
          <TextInput id="player-name" value={playerName} onChange={(e) => setPlayerName(e.target.value)} />
        </FormField>
        <FormField id="player-age" label={t('pages.playerAge')} required>
          <TextInput id="player-age" type="number" min={1} value={playerAge} onChange={(e) => setPlayerAge(e.target.value)} />
        </FormField>
        <FormField id="player-phone" label={t('pages.playerPhone')} required>
          <TextInput id="player-phone" value={playerPhone} onChange={(e) => setPlayerPhone(e.target.value)} />
        </FormField>
        <FormField id="player-address" label={t('pages.playerAddress')} required>
          <TextInput id="player-address" value={playerAddress} onChange={(e) => setPlayerAddress(e.target.value)} />
        </FormField>
        <FormField id="recommender-name" label={t('pages.recommenderName')} required>
          <TextInput id="recommender-name" value={recommender} onChange={(e) => setRecommender(e.target.value)} />
        </FormField>
        <FormField id="recommender-phone" label={t('pages.recommenderPhone')} required>
          <TextInput id="recommender-phone" value={recommenderPhone} onChange={(e) => setRecommenderPhone(e.target.value)} />
        </FormField>
        <FormField id="recommender-address" label={t('pages.recommenderAddress')} required>
          <TextInput id="recommender-address" value={recommenderAddress} onChange={(e) => setRecommenderAddress(e.target.value)} />
        </FormField>
        <Button type="submit">{t('actions.submit')}</Button>
      </form>
    </div>
  )
}
