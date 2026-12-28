import { Link } from 'react-router-dom';
import LegalArticle from '@/components/legal/LegalArticle';

const Storage = () => (
  <LegalArticle title="What we store on your device">
    <p>
      We don't use advertising or tracking cookies, which is why there's no cookie banner. Here is everything
      the site keeps in your browser.
    </p>

    <div className="overflow-x-auto">
      <table>
        <thead>
          <tr><th>What</th><th>Why</th><th>How long</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>Theme choice (<code>vite-ui-theme</code>, browser storage)</td>
            <td>Remembers light, dark or system theme after you pick one</td>
            <td>Until you clear your browser data</td>
          </tr>
          <tr>
            <td>Hosting cookie</td>
            <td>
              Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes
              from the same version of the site. It holds no information about you.
            </td>
            <td>Expires within 7 days</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p>
      Our visit statistics use no cookies and store nothing on your device. The <Link to="/privacy">Privacy</Link> page
      explains what they record.
    </p>
    <p>
      The typefaces are loaded from Google Fonts, and your browser may keep those font files in its normal cache.
    </p>
    <p>You can clear all of this at any time from your browser's settings. The site keeps working.</p>
  </LegalArticle>
);

export default Storage;
