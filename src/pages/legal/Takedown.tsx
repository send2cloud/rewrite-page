import LegalArticle, { ContactEmail } from '@/components/legal/LegalArticle';
import { LEGAL } from '@/core/legal';

const Takedown = () => (
  <LegalArticle title="Copyright and takedown requests">
    <p>
      {LEGAL.siteName} respects the rights of writers and publishers. It doesn't host or archive articles: a
      page is fetched only when a visitor asks, rewritten into a different style for that visitor, and not
      saved. A link to a rewrite simply runs the request again.
    </p>

    <h2>Publishers: exclude your site</h2>
    <p>
      If you'd rather your site or a specific page not be rewritten here, email <ContactEmail /> from an
      address at that domain, or tell us how to confirm you represent it. We'll block it.
    </p>

    <h2>Copyright notices</h2>
    <p>If you believe the site infringes your copyright, send a notice to <ContactEmail /> that includes:</p>
    <ol>
      <li>the work you say is infringed;</li>
      <li>the {LEGAL.siteName} address, or the original page address, you want blocked;</li>
      <li>your name and contact details;</li>
      <li>a statement that you believe in good faith the use isn't authorised by the owner, its agent or the law;</li>
      <li>a statement that the notice is accurate and, under penalty of perjury, that you are the owner or authorised to act for the owner;</li>
      <li>your physical or electronic signature.</li>
    </ol>
    <p>
      If a page you asked for was blocked by mistake, you can write to the same address with the link and your
      reasons, and we'll review it.
    </p>

    <h2>Other concerns</h2>
    <p>
      If a rewrite says something false or harmful about you or your organisation, send us the link at{' '}
      <ContactEmail />. Rewrites are generated fresh each time and aren't stored, but we can block the page
      or the style.
    </p>
  </LegalArticle>
);

export default Takedown;
