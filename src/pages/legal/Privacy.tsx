import { Link } from 'react-router-dom';
import LegalArticle, { ContactEmail } from '@/components/legal/LegalArticle';
import { LEGAL } from '@/core/legal';

const Privacy = () => (
  <LegalArticle title="Privacy">
    <p>
      {LEGAL.siteName} has no accounts, no sign-up and no advertising. We don't ask for your name or email and
      we don't sell or share data about you. This page says what does get processed when you use the site.
    </p>

    <h2>What you send us</h2>
    <p>
      When you ask for a rewrite, the link and the style you chose are sent to our rewrite service. It fetches
      the page, sends its text to an AI model with the style, and returns the result to your browser. We don't
      keep a database of links, page text or rewrites. Because the link and style are part of the page address,
      they can appear in the short-lived technical logs our providers keep to run and protect their services.
      Please don't put personal or secret information in a link or a style.
    </p>

    <h2>Who helps run the site</h2>
    <div className="overflow-x-auto">
      <table>
        <thead>
          <tr><th>Service</th><th>What it does</th><th>What it receives</th></tr>
        </thead>
        <tbody>
          <tr><td>Lovable</td><td>Hosts this website and counts visits</td><td>Your request for the page, and the visit statistics below</td></tr>
          <tr><td>Cloudflare</td><td>Runs the rewrite service, a page-loading browser and the AI model</td><td>Your request, the link, the page text and the style</td></tr>
          <tr><td>markdown.new</td><td>Backup page reader</td><td>The link, only if the first attempt fails</td></tr>
          <tr><td>Internet Archive</td><td>Backup copy of a page</td><td>The link, only if earlier attempts fail</td></tr>
          <tr><td>treg</td><td>Last-resort page reader</td><td>The link, only if everything else fails</td></tr>
          <tr><td>Google Fonts</td><td>Serves the typefaces</td><td>Your browser's request for the font files, including your IP address</td></tr>
        </tbody>
      </table>
    </div>
    <p>
      These services may process data in countries other than yours. The backup readers receive the link
      from our service, not from your browser.
    </p>

    <h2>Visit statistics</h2>
    <p>
      We use Lovable's built-in analytics. It uses no cookies, stores nothing on your device, doesn't keep IP
      addresses and doesn't identify visitors. Lovable collects this data for us.{' '}
      <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">Lovable's privacy policy</a>{' '}
      explains how it handles it.
    </p>
    <p>
      It records the pages visited, where visitors came from, their country, browser, operating system and
      device type, how long they stay, how fast pages load, errors, and which buttons and links are clicked.
      Detailed data is kept for 90 days and daily summaries for a year.
    </p>
    <p>
      We record clicks for every visitor, unless your browser sends a Global Privacy Control signal. We count
      basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses
      no cookies and doesn't identify you.
    </p>

    <h2>Share buttons</h2>
    <p>
      The X, Facebook and Threads buttons are plain links. Nothing is sent to those companies unless you tap
      one, which opens their site with the link to the page you were reading.
    </p>

    <h2>What's stored on your device</h2>
    <p>Very little. The <Link to="/cookies">Storage</Link> page lists it.</p>

    <h2>Children</h2>
    <p>The site isn't directed at children under 13, and rewrites of web pages can contain mature content.</p>

    <h2>Your choices and rights</h2>
    <p>
      Depending on where you live, you may have rights to access, correct or delete data about you, or to
      object to its use. We hold no account or profile for you, but if you have a request or a question,
      write to <ContactEmail /> and we'll help.
    </p>

    <h2>Changes</h2>
    <p>We'll update this page when the site changes. The date at the top shows the latest version.</p>
  </LegalArticle>
);

export default Privacy;
