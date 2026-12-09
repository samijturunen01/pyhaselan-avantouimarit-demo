/**
 * PROJECT WIRING: which layout and page component render each route of src/routes.ts.
 */
import type { ComponentType } from 'react'
import { Layout as SiteLayout } from '../layout/Layout'
import { ClubPage } from '../pages/Club'
import { HomePage } from '../pages/Home'
import { MembershipPage } from '../pages/Membership'
import { ContactPage, GalleryPage, NewsPage, NotFoundPage as SiteNotFound, PrivacyPage, RulesPage } from '../pages/Misc'
import { SafetyPage } from '../pages/Safety'
import { VisitorsPage } from '../pages/Visitors'

export const Layout: ComponentType = SiteLayout
export const NotFoundPage: ComponentType = SiteNotFound
/** Route id → page component (every page route needs one). */
export const pages: Record<string, ComponentType> = {
  home: HomePage,
  visitors: VisitorsPage,
  membership: MembershipPage,
  safety: SafetyPage,
  gallery: GalleryPage,
  club: ClubPage,
  rules: RulesPage,
  news: NewsPage,
  contact: ContactPage,
  privacy: PrivacyPage,
}
