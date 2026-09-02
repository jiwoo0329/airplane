'use client'

import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

import myAlert from '@/components/modals/MyAlert'
import { useI18n } from '@/i18n/LocaleProvider'

const EMAIL = 'sel@interlinkair.com'
const FAX = '02-335-6944'

export default function Footer () {
  const { t } = useI18n()

  const notifyPreparing = (e: React.MouseEvent) => {
    e.preventDefault()
    myAlert(t('common.preparing'))
  }

  return (
    <footer className='site_footer' id='site_footer'>
      <div className='container container--wide'>
        <div className='footer_top'>
          <div className='footer_brand reveal'>
            <Link href='/' className='footer_logo' aria-label={t('action.goHome')}>
              {/* 테마에 따라 다크/화이트 로고를 교차 노출합니다. */}
              <img src='/disc/images/logo.png' alt='' className='logo_dark' aria-hidden />
              <img src='/disc/images/logo_white.png' alt='' className='logo_light' aria-hidden />
              <span className='sr-only'>INTERLINK AVIA</span>
            </Link>

            <p className='footer_tagline'>{t('footer.tagline')}</p>

            <div className='footer_actions'>
              <Link href='/contact' className='btn btn--primary btn--sm'>
                <span className='btn_label'>{t('action.contactUs')}</span>
                <ArrowRight aria-hidden />
              </Link>
              <button type='button' className='btn btn--outline btn--sm' onClick={notifyPreparing}>
                <span className='btn_label'>{t('action.brochure')}</span>
                <ArrowUpRight aria-hidden />
              </button>
            </div>
          </div>

          <div className='footer_info reveal'>
            <dl>
              <dt>{t('footer.address')}</dt>
              <dd>{t('footer.addressValue')}</dd>

              <dt>{t('footer.email')}</dt>
              <dd className='is-accent'>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </dd>

              <dt>{t('footer.fax')}</dt>
              <dd>{FAX}</dd>

              <dt>{t('footer.info')}</dt>
              <dd>{t('footer.infoValue')}</dd>
            </dl>
          </div>
        </div>

        <div className='footer_bottom'>
          <p className='footer_copy'>{t('footer.copyright')}</p>

          <div className='footer_meta'>
            <a href='#' onClick={notifyPreparing}>
              {t('footer.privacy')}
            </a>
            <a href='#' onClick={notifyPreparing}>
              {t('footer.terms')}
            </a>
          </div>
        </div>

        <span className='footer_wordmark' aria-hidden>
          INTERLINK AVIA
        </span>
      </div>
    </footer>
  )
}
