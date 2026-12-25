import type { FormEvent } from 'react'
import { useLocale } from '../../../app/providers/LocaleProvider'
import type { EventDetails } from '../../../entities/event/types'
import { sportIcon } from '../../../shared/config/sportIcons'
import { applicationFee, formatBdt } from '../../../shared/lib/money'
import { Button } from '../../../shared/ui/Button'
import { Alert } from '../../../shared/ui/Feedback'
import { describedBy, FormField, SelectInput, TextArea, TextInput } from '../../../shared/ui/FormField'
import { ErrorSummary } from '../../../shared/ui/ErrorSummary'
import { Icon } from '../../../shared/ui/Icon'
import { useApplicationForm } from '../hooks/useApplicationForm'

export function ApplicationForm({ event }: { event: EventDetails }) {
  const { locale, localize, tx } = useLocale()
  const form = useApplicationForm(event)
  const fee = applicationFee(form.values.sportIds.length || (event.sports.length ? 0 : 1), event.feePerSport)

  function onSubmit(eventSubmit: FormEvent) {
    eventSubmit.preventDefault()
    void form.submit()
  }

  return (
    <form className="space-y-5" onSubmit={onSubmit} noValidate>
      <ErrorSummary title={tx('errorSummary')} errors={form.errorList} />
      {form.submitError ? <Alert tone="danger">{form.submitError}</Alert> : null}

      <div className="grid gap-4 md:grid-cols-2">
        <FormField id="nameEn" icon="login" label={locale === 'bn' ? 'নাম (ইংরেজি)' : 'Name (English)'} required error={form.errors.nameEn}>
          <TextInput
            id="nameEn"
            value={form.values.nameEn}
            invalid={Boolean(form.errors.nameEn)}
            aria-describedby={describedBy('nameEn', undefined, form.errors.nameEn)}
            onChange={(e) => form.update('nameEn', e.target.value)}
            autoComplete="name"
          />
        </FormField>
        <FormField id="nameBn" icon="login" label={locale === 'bn' ? 'নাম (বাংলা)' : 'Name (Bangla)'} required error={form.errors.nameBn}>
          <TextInput
            id="nameBn"
            value={form.values.nameBn}
            invalid={Boolean(form.errors.nameBn)}
            aria-describedby={describedBy('nameBn', undefined, form.errors.nameBn)}
            onChange={(e) => form.update('nameBn', e.target.value)}
          />
        </FormField>
        <FormField id="dateOfBirth" icon="events" label={locale === 'bn' ? 'জন্ম তারিখ' : 'Date of birth'} required error={form.errors.dateOfBirth}>
          <TextInput
            id="dateOfBirth"
            type="date"
            value={form.values.dateOfBirth}
            invalid={Boolean(form.errors.dateOfBirth)}
            onChange={(e) => form.update('dateOfBirth', e.target.value)}
          />
        </FormField>
        <FormField id="gender" icon="login" label={locale === 'bn' ? 'লিঙ্গ' : 'Gender'} required>
          <SelectInput id="gender" value={form.values.gender} onChange={(e) => form.update('gender', e.target.value as typeof form.values.gender)}>
            <option value="male">{locale === 'bn' ? 'ছেলে' : 'Male'}</option>
            <option value="female">{locale === 'bn' ? 'মেয়ে' : 'Female'}</option>
            <option value="other">{locale === 'bn' ? 'অন্যান্য' : 'Other'}</option>
          </SelectInput>
        </FormField>
        <FormField
          id="birthRegistration"
          icon="copy"
          label={locale === 'bn' ? 'জন্মনিবন্ধন নম্বর' : 'Birth registration number'}
          required
          error={form.errors.birthRegistration}
          hint={locale === 'bn' ? 'সনদ অনুযায়ী ১৭ সংখ্যা' : '17 digits as printed on the certificate'}
        >
          <TextInput
            id="birthRegistration"
            inputMode="numeric"
            value={form.values.birthRegistration}
            invalid={Boolean(form.errors.birthRegistration)}
            aria-describedby={describedBy('birthRegistration', 'hint', form.errors.birthRegistration)}
            onChange={(e) => form.update('birthRegistration', e.target.value)}
          />
        </FormField>
        <FormField id="currentClass" icon="school" label={locale === 'bn' ? 'বর্তমান শ্রেণি' : 'Current class'} required error={form.errors.currentClass}>
          <TextInput
            id="currentClass"
            value={form.values.currentClass}
            invalid={Boolean(form.errors.currentClass)}
            onChange={(e) => form.update('currentClass', e.target.value)}
          />
        </FormField>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <FormField id="guardianName" icon="login" label={locale === 'bn' ? 'অভিভাবকের নাম' : 'Guardian name'} required error={form.errors.guardianName}>
          <TextInput id="guardianName" value={form.values.guardianName} invalid={Boolean(form.errors.guardianName)} onChange={(e) => form.update('guardianName', e.target.value)} />
        </FormField>
        <FormField id="guardianRelation" icon="login" label={locale === 'bn' ? 'সম্পর্ক' : 'Relation'} required error={form.errors.guardianRelation}>
          <TextInput id="guardianRelation" value={form.values.guardianRelation} invalid={Boolean(form.errors.guardianRelation)} onChange={(e) => form.update('guardianRelation', e.target.value)} />
        </FormField>
        <FormField id="guardianPhone" icon="phone" label={locale === 'bn' ? 'অভিভাবকের মোবাইল' : 'Guardian mobile'} required error={form.errors.guardianPhone}>
          <TextInput id="guardianPhone" inputMode="tel" value={form.values.guardianPhone} invalid={Boolean(form.errors.guardianPhone)} onChange={(e) => form.update('guardianPhone', e.target.value)} />
        </FormField>
        <FormField id="phone" icon="phone" label={locale === 'bn' ? 'প্রার্থীর মোবাইল' : 'Applicant mobile'} required error={form.errors.phone}>
          <TextInput id="phone" inputMode="tel" value={form.values.phone} invalid={Boolean(form.errors.phone)} onChange={(e) => form.update('phone', e.target.value)} />
        </FormField>
        <FormField id="email" icon="contact" label={locale === 'bn' ? 'ইমেইল (ঐচ্ছিক)' : 'Email (optional)'} error={form.errors.email}>
          <TextInput id="email" type="email" value={form.values.email} invalid={Boolean(form.errors.email)} onChange={(e) => form.update('email', e.target.value)} />
        </FormField>
        <FormField id="photoName" icon="photo" label={locale === 'bn' ? 'ছবি (ফাইলের নাম)' : 'Photo file'}>
          <TextInput
            id="photoName"
            type="file"
            accept="image/*"
            onChange={(e) => form.update('photoName', e.target.files?.[0]?.name ?? '')}
          />
        </FormField>
      </div>

      <FormField id="address" icon="location" label={locale === 'bn' ? 'ঠিকানা' : 'Address'} required error={form.errors.address}>
        <TextArea id="address" value={form.values.address} invalid={Boolean(form.errors.address)} onChange={(e) => form.update('address', e.target.value)} />
      </FormField>

      <div className="grid gap-4 md:grid-cols-3">
        <FormField id="division" icon="location" label={locale === 'bn' ? 'বিভাগ' : 'Division'} required error={form.errors.division}>
          <TextInput id="division" value={form.values.division} invalid={Boolean(form.errors.division)} onChange={(e) => form.update('division', e.target.value)} />
        </FormField>
        <FormField id="district" icon="location" label={locale === 'bn' ? 'জেলা' : 'District'} required error={form.errors.district}>
          <TextInput id="district" value={form.values.district} invalid={Boolean(form.errors.district)} onChange={(e) => form.update('district', e.target.value)} />
        </FormField>
        <FormField id="centerId" icon="location" label={locale === 'bn' ? 'পরীক্ষা কেন্দ্র' : 'Exam center'} required error={form.errors.centerId}>
          <SelectInput id="centerId" value={form.values.centerId} invalid={Boolean(form.errors.centerId)} onChange={(e) => form.update('centerId', e.target.value)}>
            <option value="">{locale === 'bn' ? 'নির্বাচন করুন' : 'Select'}</option>
            {event.centers.map((center) => (
              <option key={center.id} value={center.id}>
                {localize(center.name)}
              </option>
            ))}
          </SelectInput>
        </FormField>
      </div>

      {event.sports.length > 0 ? (
        <fieldset id="sportIds" className="rounded-xl border border-line p-4">
          <legend className="inline-flex items-center gap-1.5 px-1 font-semibold text-navy">
            <Icon name="sport" className="h-4 w-4 text-primary" />
            {locale === 'bn' ? 'ক্রীড়া বিভাগ' : 'Sports'} *
          </legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 md:grid-cols-3">
            {event.sports.map((sport) => {
              const checked = form.values.sportIds.includes(sport.id)
              const SportIcon = sportIcon(sport.id)
              return (
                <label key={sport.id} className="flex min-h-11 items-center gap-2">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      form.update(
                        'sportIds',
                        checked
                          ? form.values.sportIds.filter((id) => id !== sport.id)
                          : [...form.values.sportIds, sport.id],
                      )
                    }
                  />
                  <SportIcon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {localize(sport.name)}
                </label>
              )
            })}
          </div>
          {form.errors.sportIds ? (
            <p className="mt-2 text-sm font-semibold text-danger" role="alert">
              {form.errors.sportIds}
            </p>
          ) : null}
        </fieldset>
      ) : null}

      <p className="flex items-center gap-2 rounded-xl bg-primary-soft p-4 font-semibold text-primary">
        <Icon name="pay" />
        {locale === 'bn' ? 'প্রদেয় ফি' : 'Payable fee'}: {formatBdt(fee, locale)}
      </p>

      <div id="declaration">
        <label className="flex items-start gap-2">
          <input
            className="mt-1"
            type="checkbox"
            checked={form.values.declaration}
            onChange={(e) => form.update('declaration', e.target.checked)}
          />
          <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <span>
            {locale === 'bn'
              ? 'আমি ঘোষণা করছি যে প্রদত্ত তথ্য সঠিক এবং জন্মনিবন্ধন সনদের সাথে মিল রয়েছে।'
              : 'I declare that the information is correct and matches the birth registration certificate.'}
          </span>
        </label>
        {form.errors.declaration ? (
          <p className="mt-1 text-sm font-semibold text-danger" role="alert">
            {form.errors.declaration}
          </p>
        ) : null}
      </div>

      <Button type="submit" size="lg" disabled={form.submitting}>
        <Icon name="apply" />
        {form.submitting ? tx('loading') : tx('submit')}
      </Button>
    </form>
  )
}
