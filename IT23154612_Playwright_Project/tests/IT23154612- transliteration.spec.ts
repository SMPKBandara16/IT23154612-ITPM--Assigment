import { test, expect } from '@playwright/test';

test.describe('Sinhala Transliteration - 37 Test Cases', () => {

  const testCases = [

    // ================= POSITIVE FUNCTIONAL =================
    { id: "Pos_Fun_0001", name: "Agreement phrase", input: "eka hari lassanayi kiyala mata hithenavaa", expected: "එක හරි ලස්සනයි කියල මට හිතෙනවා" },
    { id: "Pos_Fun_0002", name: "Mixed-language input", input: "machan mata adha meeting ekak thiyenavaa", expected: "මචන් මට අද meeting එකක් තියෙනවා" },
    { id: "Pos_Fun_0003", name: "Short request", input: "mata help ekak karanna puLuvandha?", expected: "මට help එකක් කරන්න පුළුවන්ද?" },
    { id: "Pos_Fun_0004", name: "Simple sentence", input: "mama paasal yanavaa", expected: "මම පාසල් යනවා" },
    { id: "Pos_Fun_0005", name: "Compound sentence", input: "mama naanna yanavaa, passee ennam", expected: "මම නාන්න යනවා, පස්සේ එන්නම්" },
    { id: "Pos_Fun_0006", name: "Question sentence", input: "oyaa gedhara monavadha karannee?", expected: "ඔයා ගෙදර මොනවද කරන්නේ?" },
    { id: "Pos_Fun_0007", name: "Imperative", input: "vahaama yanna?", expected: "වහාම යන්න?" },
    { id: "Pos_Fun_0008", name: "Polite phrase", input: "karuNaakaralaa mata udhavvak karanna", expected: "කරුණාකරලා මට උදව්වක් කරන්න" },
    { id: "Pos_Fun_0009", name: "Negative sentence", input: "mama paasal ennee naehae", expected: "මම පාසල් එන්නේ නැහැ" },
    { id: "Pos_Fun_0010", name: "Long sentence", input: "oyaa mama kalin kivva vidhihata vaeda karagaththee naedhdha", expected: "ඔයා මම කලින් කිව්ව විදිහට වැඩ කරගත්තේ නැද්ද" },
    { id: "Pos_Fun_0011", name: "Thanks phrase", input: "bohooma sthuthiyi machan", expected: "බොහෝම ස්තුතියි මචන්" },
    { id: "Pos_Fun_0012", name: "Apology phrase", input: "samaavenna", expected: "සමාවෙන්න" },
    { id: "Pos_Fun_0013", name: "Instruction sentence", input: "meeka hari lassanayi needha?", expected: "මේක හරි ලස්සනයි නේද?" },
    { id: "Pos_Fun_0014", name: "Request sentence", input:  "mata podi dheyak dhenna puLuvan", expected: "මට පොඩි දෙයක් දෙන්න පුළුවන්" },
    { id: "Pos_Fun_0015", name: "Future tense", input: "mama heta ennam", expected: "මම හෙට එන්නම්" },
    { id: "Pos_Fun_0016", name: "Past tense", input: "mama ehema kiyalaa thiyenna puluvan.", expected: "මම එහෙම කියලා තියෙන්න පුලුවන්." },
    { id: "Pos_Fun_0017", name: "Emotional phrase", input: "mama adha hari sathutin inne", expected: "මම අද හරි සතුටින් ඉන්න" },
    { id: "Pos_Fun_0018", name: "Advice sentence", input: "oyaa hoDHA vidhihata vaeda karanna Lamayek", expected: "ඔයා හොඳ විදිහට වැඩ කරන්න ළමයෙක්" },
    { id: "Pos_Fun_0019", name: "Motivation", input: "mokakdha karannee?", expected: "මොකක්ද කරන්නේ?" },
    { id: "Pos_Fun_0020", name: "Simple chat", input: "oyaa hari narakayi", expected: "ඔයා හරි නරකයි" },

    // ================= NEGATIVE FUNCTIONAL =================
    { id: "Neg_Fun_0001", name: "Mixed input", input: "mama adha game ekak kelinma gahanavaa. ", expected: "mama adha game ekak kelinma gahanavaa. " },
    { id: "Neg_Fun_0002", name: "Numbers in input", input: "mama friends la samaga muunagaehenavaae", expected: "mama friends la samaga muunagaehenavaae" },
    { id: "Neg_Fun_0003", name: "Special characters", input: "api @ office yanavaa", expected: "mama passe homework karanavaa." },
    { id: "Neg_Fun_0004", name: "English only", input: "mama gedhara giyaama rest karanavaa.", expected: "mama gedhara giyaama rest karanavaa." },
    { id: "Neg_Fun_0005", name: "Multiple spaces", input: "mama adha film ekak balannavaa.", expected: "mama adha film ekak balannavaa." },
    { id: "Neg_Fun_0006", name: "Mixed input", input: "mama school yanavaa!!!??", expected: "mama school yanavaa!!!??" },
    { id: "Neg_Fun_0007", name: "Very long input", input: "hari hari hari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari Hari Hari Hari Hari", expected: "hari hari hari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari harihari Hari Hari Hari Hari" },
    { id: "Neg_Fun_0008", name: "Numbers + special characters ", input: " Mama passe phone eka gannavaa", expected: "Mama passe phone eka gannavaa" },

    // ================= POSITIVE UI =================
    { id: "Pos_UI_0001", name: "", input: "mata bada giniyi", expected: "මට බඩ ගිනියි" },
    { id: "Pos_UI_0002", name: "Simple future plan", input: "mama jaya gannavaa mayi", expected: "මම ජය ගන්නවා මයි" },
    { id: "Pos_UI_0003", name: "", input: "obata suba anaagathayak", expected: "ඔබට සුබ අනාගතයක්" },
    { id: "Pos_UI_0004", name: "Text selection", input: "obata sathutuyidha dhaen?", expected: "ඔබට සතුටුයිද දැන්?" },
    { id: "Pos_UI_0005", name: "Responsive display", input: "mama heta gedhara yanavaa", expected: "මම හෙට ගෙදර යනවා" },

    // ================= NEGATIVE UI =================
    { id: "Neg_UI_0001", name: "Long UI lag", input: "mam mam mam mam mam mam", expected: "mam mam mam mam mam mam" },
    { id: "Neg_UI_0002", name: "Overflow handling", input: "oyaa sahoodharayaa hamuvanna epaa?", expected: "oyaa sahoodharayaa hamuvanna epaa? " },
    { id: "Neg_UI_0003", name: "Page reload behavior", input: "mama bonna yanavaa ", expected: "mama bonna yanavaa " },
    { id: "Neg_UI_0004", name: "No update UI", input: "mama vaedata yanavaa, oyata kohomadha?", expected: "mama vaedata yanavaa, oyata kohomadha?" },

    

  ];

  for (const tc of testCases) {
  test(`${tc.id} - ${tc.name}`, async ({ page }) => {

    // 1. Navigate to the Swift Translator website
    await page.goto('https://www.swifttranslator.com/');

    // 2. Select the Singlish input textarea (using placeholder)
    const inputArea = page.getByPlaceholder('Input Your Singlish Text Here.');
    const inputSelector = 'textarea[placeholder="Input Your Singlish Text Here."]';

    // Use chunked typing to simulate real user input so the site's IME processes sequences correctly.
    await page.fill(inputSelector, '');
    await inputArea.click();
    const text = tc.input;
    const CHUNK = 200; // characters per chunk to avoid Playwright typing timeouts
    if (text.length === 0) {
      // nothing to type
    } else if (text.length <= CHUNK) {
      await inputArea.type(text, { delay: 35 });
    } else {
      for (let i = 0; i < text.length; i += CHUNK) {
        const chunk = text.slice(i, i + CHUNK);
        await inputArea.type(chunk, { delay: 25 });
        // allow the page to process chunk
        await page.waitForTimeout(100);
      }
    }
    // Ensure compositionend/input events fired after typing
    await page.evaluate((sel) => {
      const el = document.querySelector(sel) as HTMLTextAreaElement | null;
      if (!el) return;
      el.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, cancelable: true, data: el.value }));
      el.dispatchEvent(new Event('input', { bubbles: true }));
    }, inputSelector);

    // Special handling for the Clear-input UI test: click the first Clear button found
    if (tc.id === 'Pos_UI_0002') {
      const clearLocator = page.getByRole('button', { name: /clear/i });
      try {
        await clearLocator.first().click();
      } catch (err) {
        // Fallback: select-all + delete
        await inputArea.click();
        const modifier = process.platform === 'darwin' ? 'Meta' : 'Control';
        await page.keyboard.press(`${modifier}+A`);
        await page.keyboard.press('Backspace');
      }
    }

    // 3. Select the output box
    // Based on your HTML, it's a div with bg-slate-50 following the "Sinhala" title
    const outputBox = page.locator('.card:has-text("Sinhala") .bg-slate-50');

    // 4. Wait for the translation to appear (it's automatic)
    // We wait until the text content matches or contains our expected value
    // Allow more time for conversion on slower environments
    await expect(outputBox).toContainText(tc.expected, { timeout: 10000 });

    const output = await outputBox.textContent();
    console.log(`Running: ${tc.id} | Result: ${output}`);

    expect(output).toContain(tc.expected);
  });
}

});