/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import kotakAppHtml from '../www/index.html?raw';

export default function App() {
  return (
    <main className="w-screen h-screen overflow-hidden bg-[#F3F5F8]">
      <iframe
        title="Kotak811 Tracker"
        srcDoc={kotakAppHtml}
        className="w-full h-full border-0 block"
      />
    </main>
  );
}
