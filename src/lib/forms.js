// What each website form contains, and which inbox it goes to. Server only.
// Field names match the `id`s in ContactForm, ReferralForm and ApplicationForm:
// add a field in both places, or it won't appear in the email.
import { MC } from '@/data/contact'
import { JOBS } from '@/data/jobs'

const SELF = 'Myself'
const req = true
const jobTitle = (slug) => JOBS.find(j => j.slug === slug)?.title ?? 'Other or general interest'

// Field: [name, label, required, format]. `required` can depend on the answers.
export const FORMS = {
  'general-enquiry': {
    to: MC.email,
    subject: v => `Website enquiry: ${v['gen-subject']}`,
    replyTo: v => ({ name: `${v['gen-fname']} ${v['gen-lname']}`, address: v['gen-email'] }),
    emails: ['gen-email'],
    sections: [['', [
      ['gen-fname', 'First name', req], ['gen-lname', 'Last name', req],
      ['gen-email', 'Email', req], ['gen-phone', 'Phone'],
      ['gen-subject', 'Subject', req], ['gen-msg', 'Message', req],
    ]]],
  },

  callback: {
    to: MC.email,
    subject: v => `Callback request: ${v['cb-time']}`,
    replyTo: v => ({ name: v['cb-name'], address: v['cb-email'] }),
    emails: ['cb-email'],
    sections: [['', [
      ['cb-name', 'Name', req], ['cb-phone', 'Phone', req], ['cb-email', 'Email'],
      ['cb-time', 'Preferred time', req], ['cb-topic', 'About'],
    ]]],
  },

  feedback: {
    to: MC.email,
    subject: v => `Website feedback: ${v['fb-rating']}`,
    replyTo: v => ({ name: v['fb-name'], address: v['fb-email'] }),
    emails: ['fb-email'],
    sections: [['', [
      ['fb-name', 'Name'], ['fb-email', 'Email'], ['fb-service', 'Service used'],
      ['fb-rating', 'Rating', req], ['fb-msg', 'Feedback', req],
    ]]],
  },

  complaint: {
    to: MC.email,
    subject: () => 'COMPLAINT from the website',
    replyTo: v => ({ name: v['cmp-name'], address: v['cmp-email'] }),
    emails: ['cmp-email'],
    sections: [['', [
      ['cmp-name', 'Name', req], ['cmp-email', 'Email', req], ['cmp-phone', 'Phone'],
      ['cmp-date', 'Date of incident'], ['cmp-desc', 'What happened', req],
      ['cmp-res', 'What would make it right'],
    ]]],
  },

  'job-application': {
    to: MC.email,
    subject: v => `Job application: ${jobTitle(v['app-position'])}`,
    replyTo: v => ({ name: `${v['app-fname']} ${v['app-lname']}`, address: v['app-email'] }),
    emails: ['app-email'],
    files: { name: 'app-cv', types: ['pdf', 'doc', 'docx'] },
    sections: [['', [
      ['app-fname', 'First name', req], ['app-lname', 'Last name', req],
      ['app-email', 'Email', req], ['app-phone', 'Phone', req],
      ['app-position', 'Position', req, jobTitle], ['app-rights', 'Work rights', req],
      ['app-start', 'Available from'], ['app-linkedin', 'LinkedIn'],
      ['app-certs', 'Certifications'], ['app-cover', 'About them', req],
    ]]],
  },

  // The subject leaves out names and health details, because subjects show up
  // on phone lock screens.
  referral: {
    to: MC.referralEmail,
    subject: v => (v['ref-for'] === SELF ? 'New referral: self-referral' : 'New referral'),
    replyTo: v => (v['ref-for'] === SELF
      ? { name: v['ref-pname'], address: v['ref-pemail'] }
      : { name: v['ref-name'], address: v['ref-email'] }),
    emails: ['ref-email', 'ref-pemail'],
    files: { name: 'ref-files', types: ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png'] },
    sections: [
      ['Referred by', [
        ['ref-for', 'Referring', req],
        ['ref-name', 'Name', v => v['ref-for'] !== SELF],
        ['ref-role', 'Role', v => v['ref-for'] === 'Someone I work with'],
        ['ref-relation', 'How they know the person'], ['ref-org', 'Organisation'],
        ['ref-email', 'Email', v => v['ref-for'] !== SELF],
        ['ref-phone', 'Phone', v => v['ref-for'] !== SELF],
      ]],
      ['Participant', [
        ['ref-pname', 'Name', req], ['ref-dob', 'Date of birth', req], ['ref-gender', 'Gender'],
        ['ref-address', 'Suburb or address', req], ['ref-ndis', 'NDIS number'],
        ['ref-plan', 'Plan managed by'], ['ref-health', 'Disability and health needs'],
      ]],
      ['Supports', [['ref-services', 'Supports wanted'], ['ref-reason', 'Reason for referral', req]]],
      ['Getting in touch', [
        ['ref-first', 'Contact first', v => v['ref-for'] !== SELF, x => (x === 'Me' ? 'The referrer' : 'The participant')],
        ['ref-pphone', 'Participant phone', v => v['ref-for'] === SELF || v['ref-first'] !== 'Me'],
        ['ref-pemail', 'Participant email'], ['ref-method', 'Best way to make contact'],
        ['ref-times', 'Good times to call'], ['ref-language', 'Main language'],
        ['ref-interpreter', 'Interpreter needed'], ['ref-notes', 'Anything else'],
        ['ref-consent', 'Consent given', req],
      ]],
    ],
  },
}
