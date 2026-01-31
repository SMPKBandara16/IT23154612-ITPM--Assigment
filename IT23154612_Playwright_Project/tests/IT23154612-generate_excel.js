const XLSX = require('xlsx');

// Array of all 37 test cases
const testCases = [
  // ---------------- Positive Functional Test Cases ----------------
  {
    "TC ID": "Pos_Fun_0001",
    "Test case name": "Convert a short daily agreement phrase",
    "Input length type": "S",
    "Input": "eka hari lassanayi kiyala mata hithenavaa",
    "Expected output": "එක හරි ලස්සනයි කියල මට හිතෙනවා",
    "Actual output": "එක හරි ලස්සනයි කියල මට හිතෙනවා",
    "Status": "Pass",
    "Accuracy justification / Description": "The greeting meaning is preserved.",
    "What is covered by the test": "Greeting / request / response; Interrogative; S (≤30 characters); Accuracy validation"
  },
  {
    "TC ID": "Pos_Fun_0002",
    "Test case name": "Long mixed-language input",
    "Input length type": "M",
    "Input": "mama pansal yanavaa, namuth vaessa nisaa dhaen yannee naehae.",
    "Expected output": "මම පන්සල් යනවා, නමුත් වැස්ස නිසා දැන් යන්නේ නැහැ.",
    "Actual output": "මම පන්සල් යනවා, නමුත් වැස්ස නිසා දැන් යන්නේ නැහැ.",
    "Status": "Pass",
    "Accuracy justification / Description": "Both clauses converted accurately.",
    "What is covered by the test": "Word combination / phrase pattern; Compound sentence; M (31–299 characters); Accuracy validation"
  },
  {
    "TC ID": "Pos_Fun_0003",
    "Test case name": "Convert a short request phrase",
    "Input length type": "M",
    "Input": "karuNaakaralaa mata gedhara yanna puLuvandha?",
    "Expected output": "කරුණාකරලා මට ගෙදර යන්න පුළුවන්ද?",
    "Actual output": "කරුණාකරලා මට ගෙදර යන්න පුළුවන්ද?",
    "Status": "Pass",
    "Accuracy justification / Description": "Polite tone preserved.",
    "What is covered by the test": "Greeting / request / response; Interrogative; M (31–299 characters); Accuracy validation"
  },
  {
    "TC ID": "Pos_Fun_0004",
    "Test case name": "Convert a compound sentence",
    "Input length type": "S",
    "Input": "mama paasal yanavaa",
    "Expected output": "මම පාසල් යනවා",
    "Actual output": "මම පාසල් යනවා",
    "Status": "Pass",
    "Accuracy justification / Description": "Compound sentence meaning preserved.",
    "What is covered by the test": "Word combination / phrase pattern; Compound sentence; S (≤30 characters); Accuracy validation"
  },
  {
    "TC ID": "Pos_Fun_0005",
    "Test case name": "Convert a complex sentence",
    "Input length type": "L",
    "Input": "mama naanna yanavaa, passee ennam",
    "Expected output": "මම නාන්න යනවා, පස්සේ එන්නම්",
    "Actual output": "මම නාන්න යනවා, පස්සේ එන්නම්",
    "Status": "Pass",
    "Accuracy justification / Description": "Complex sentence handled correctly.",
    "What is covered by the test": "Word combination / phrase pattern; Complex sentence; L (≥300 characters); Accuracy validation"
  },
  {
    "TC ID": "Pos_Fun_0006",
    "Test case name": "Convert interrogative sentence",
    "Input length type": "S",
    "Input": "oyaa gedhara monavadha karannee?",
    "Expected output": "ඔයා ගෙදර මොනවද කරන්නේ?",
    "Actual output": "ඔයා ගෙදර මොනවද කරන්නේ?",
    "Status": "Pass",
    "Accuracy justification / Description": "Question is correctly converted.",
    "What is covered by the test": "Daily language usage; Interrogative; S (≤30 characters); Accuracy validation"
  },
  {
    "TC ID": "Pos_Fun_0007",
    "Test case name": "Convert imperative sentence",
    "Input length type": "S",
    "Input": "vahaama yanna?",
    "Expected output": "වහාම යන්න?",
    "Actual output": "වහාම යන්න?",
    "Status": "Pass",
    "Accuracy justification / Description": "Command is correctly converted.",
    "What is covered by the test": "Daily language usage; Imperative; S (≤30 characters); Accuracy validation"
  },
  {
    "TC ID": "Pos_Fun_0008",
    "Test case name": "Convert positive sentence",
    "Input length type": "M",
    "Input": "karuNaakaralaa mata udhavvak karanna",
    "Expected output": "කරුණාකරලා මට උදව්වක් කරන්න",
    "Actual output": "කරුණාකරලා මට උදව්වක් කරන්න",
    "Status": "Pass",
    "Accuracy justification / Description": "Positive sentence preserved.",
    "What is covered by the test": "Daily language usage; Present tense; M (31–299 characters); Accuracy validation"
  },
  {
    "TC ID": "Pos_Fun_0009",
    "Test case name": "Convert negative sentence",
    "Input length type": "S",
    "Input": "mama pasal ennee naehae",
    "Expected output": "මම පාසල් එන්නේ නැහැ",
    "Actual output": "මම පාසල් එන්නේ නැහැ",
    "Status": "Pass",
    "Accuracy justification / Description": "Negative sentence preserved.",
    "What is covered by the test": "Daily language usage; Present tense; S (≤30 characters); Accuracy validation"
  },
  {
    "TC ID": "Pos_Fun_0010",
    "Test case name": "Convert polite phrasing",
    "Input length type": "M",
    "Input": "oyaa mama kalin kivva vidhihata vaeda karagaththee naedhdha",
    "Expected output": "ඔයා මම කලින් කිව්ව විදිහට වැඩ කරගත්තේ නැද්ද",
    "Actual output": "ඔයා මම කලින් කිව්ව විදිහට වැඩ කරගත්තේ නැද්ද",
    "Status": "Pass",
    "Accuracy justification / Description": "Polite phrasing handled.",
    "What is covered by the test": "Daily language usage; Polite phrasing; M (31–299 characters); Accuracy validation"
  },
  {
    "TC ID": "Pos_Fun_0011",
    "Test case name": "Frequent expression conversion",
    "Input length type": "S",
    "Input": "bohooma sthuthiyi machan",
    "Expected output": "බොහෝම ස්තුතියි මචන්",
    "Actual output": "බොහෝම ස්තුතියි මචන්",
    "Status": "Pass",
    "Accuracy justification / Description": "Frequent day-to-day expression converted correctly.",
    "What is covered by the test": "Daily language usage; Simple sentence; S (≤30 characters); Accuracy validation"
  },
  {
    "TC ID": "Pos_Fun_0012",
    "Test case name": "Repeated word emphasis",
    "Input length type": "S",
    "Input": "samaavenna",
    "Expected output": "සමාවෙන්න",
    "Actual output": "සමාවෙන්න",
    "Status": "Pass",
    "Accuracy justification / Description": "Repeated words converted correctly.",
    "What is covered by the test": "Word combination / phrase pattern; Simple sentence; S (≤30 characters); Accuracy validation"
  },
  {
    "TC ID": "Pos_Fun_0013",
    "Test case name": "Tense variation past",
    "Input length type": "S",
    "Input": "meeka hari lassanayi needha?",
    "Expected output": "මේක හරි ලස්සනයි නේද?",
    "Actual output": "මේක හරි ලස්සනයි නේද?",
    "Status": "Pass",
    "Accuracy justification / Description": "Past tense correctly converted.",
    "What is covered by the test": "Tense variation; Past tense; S (≤30 characters); Accuracy validation"
  },
  {
    "TC ID": "Pos_Fun_0014",
    "Test case name": "Tense variation present",
    "Input length type": "M",
    "Input": "mata podi dheyak dhenna puLuvan",
    "Expected output": "මට පොඩි දෙයක් දෙන්න පුළුවන් ",
    "Actual output": "මට පොඩි දෙයක් දෙන්න පුළුවන් ",
    "Status": "Pass",
    "Accuracy justification / Description": "Present tense correctly converted.",
    "What is covered by the test": "Tense variation; Present tense; M (31–299 characters); Accuracy validation"
  },
  {
    "TC ID": "Pos_Fun_0015",
    "Test case name": "Tense variation future",
    "Input length type": "S",
    "Input": "mama heta ennam",
    "Expected output": "මම හෙට එන්නම්",
    "Actual output": "මම හෙට එන්නම්",
    "Status": "Pass",
    "Accuracy justification / Description": "Future tense correctly converted.",
    "What is covered by the test": "Tense variation; Future tense; S (≤30 characters); Accuracy validation"
  },
  {
    "TC ID": "Pos_Fun_0016",
    "Test case name": "Tense variation future",
    "Input length type": "S",
    "Input": "mama ehema kiyalaa thiyenna puluvan.",
    "Expected output": "මම එහෙම කියලා තියෙන්න පුලුවන්.",
    "Actual output": "මම එහෙම කියලා තියෙන්න පුලුවන්.",
    "Status": "Pass",
    "Accuracy justification / Description": "Future tense correctly converted.",
    "What is covered by the test": "Tense variation; Future tense; S (≤30 characters); Accuracy validation"
  },
{
    "TC ID": "Pos_Fun_0017",
    "Test case name": "Tense variation future",
    "Input length type": "M",
    "Input": "mama adha hari sathutin inne",
    "Expected output": "මම අද හරි සතුටින් ඉන්නේ",
    "Actual output": "මම අද හරි සතුටින් ඉන්නේ",
    "Status": "Pass",
    "Accuracy justification / Description": "Future tense correctly converted.",
    "What is covered by the test": "Tense variation; Future tense; M (31–299 characters); Accuracy validation"
  },
{
    "TC ID": "Pos_Fun_0018",
    "Test case name": "Tense variation future",
    "Input length type": "M",
    "Input": "oyaa hoDHA vidhihata vaeda karana Lamayek",
    "Expected output": "ඔයා හොඳ විදිහට වැඩ කරන ළමයෙක්",
    "Actual output": "ඔයා හොඳ විදිහට වැඩ කරන ළමයෙක්",
    "Status": "Pass",
    "Accuracy justification / Description": "Future tense correctly converted.",
    "What is covered by the test": "Tense variation; Future tense; M (31–299 characters); Accuracy validation"
  },
{
    "TC ID": "Pos_Fun_0019",
    "Test case name": "Tense variation future",
    "Input length type": "S",
    "Input": "mokakdha karannee?",
    "Expected output": "මොකක්ද කරන්නේ?",
    "Actual output": "මොකක්ද කරන්නේ?",
    "Status": "Pass",
    "Accuracy justification / Description": "Future tense correctly converted.",
    "What is covered by the test": "Tense variation; Future tense; S (≤30 characters); Accuracy validation"
  },{
    "TC ID": "Pos_Fun_0020",
    "Test case name": "Tense variation future",
    "Input length type": "S",
    "Input": "oyaa hari narakayi",
    "Expected output": "ඔයා හරි නරකයි",
    "Actual output": "ඔයා හරි නරකයි",
    "Status": "Pass",
    "Accuracy justification / Description": "Future tense correctly converted.",
    "What is covered by the test": "Tense variation; Future tense; S (≤30 characters); Accuracy validation"
  },

 {
    "TC ID": "Neg_Fun_001",
    "Test case name": "Incorrect transliteration with mixed languag",
    "Input length type": "M",
    "Input": "mama adha game ekak kelinma gahanavaa. ",
    "Expected output": "mama adha game ekak kelinma gahanavaa. ",
    "Actual output": "මම අද game එකක් කෙලින්ම ගහනවා ",
    "Status": "Fail",
    "Accuracy justification / Description": "System fails to convert mixed language input correctly.",
    "What is covered by the test": "Mixed Singlish + English; Simple sentence; M (31–299 characters); Robustness validation"
  },
  {
    "TC ID": "Neg_Fun_002",
    "Test case name": "Numbers in input",
    "Input length type": "M",
    "Input": "mama friends la samaga muunagaehenavaa",
    "Expected output": "mama friends la samaga muunagaehenavaa",
    "Actual output": "මම friends ල සමග මුනගැහෙනවා",
    "Status": "Fail",
    "Accuracy justification / Description": "System does not process inputs with numbers correctly.",
    "What is covered by the test": "Punctuation / numbers; Simple sentence; M (31–299 characters); Robustness validation"
  },
  {
    "TC ID": "Neg_Fun_003",
    "Test case name": "Special symbols in input",
    "Input length type": "S",
    "Input": "mama passe homework karanavaa.",
    "Expected output": "mama passe homework karanavaa.",
    "Actual output": "මම පස්සේ homework කරනවා.",
    "Status": "Fail",
    "Accuracy justification / Description": "System does not process inputs with special symbols correctly.",
    "What is covered by the test": "Punctuation / numbers; Simple sentence; S (≤30 characters); Robustness validation"
  },
  {
    "TC ID": "Neg_Fun_004",
    "Test case name": "English only input with extra spaces",
    "Input length type": "S",
    "Input": "mama gedhara giyaama rest karanavaa.",
    "Expected output": "mama gedhara giyaama rest karanavaa.",
    "Actual output": "මම ගෙදර ගියාම rest කරනවා.",
    "Status": "Fail",
    "Accuracy justification / Description": "System fails to handle mixed capitalization in input correctly.",
    "What is covered by the test": "Typographical error handling; Simple sentence; S (≤30 characters); Robustness validation"
  },
  {
    "TC ID": "Neg_Fun_005",
    "Test case name": "Multiple spaces between words",
    "Input length type": "S",
    "Input": "mama adha film ekak balannavaa.",
    "Expected output": "mama adha film ekak balannavaa.",
    "Actual output": "මම අද film එකක් බලන්නවා.",
    "Status": "Fail",
    "Accuracy justification / Description": "System fails to normalize multiple spaces into single space during conversion.",
    "What is covered by the test": "Typographical error handling; Simple sentence; S (≤30 characters); Robustness validation"
  },
  {
    "TC ID": "Neg_Fun_006",
    "Test case name": "Unsupported punctuation combination",
    "Input length type": "S",
    "Input": "mama school yanavaa!!!??",
    "Expected output": "mama school yanavaa!!!??",
    "Actual output": "මම school යනවා!!!??",
    "Status": "Fail",
    "Accuracy justification / Description": "System fails to convert text correctly when multiple punctuation marks are combined.",
    "What is covered by the test": "Punctuation / numbers; Simple sentence; S (≤30 characters); Robustness validation"
  },
  {
    "TC ID": "Neg_Fun_007",
    "Test case name": "Long input with repeated words",
    "Input length type": "L",
    "Input": "hari hari ".repeat(50),
    "Expected output": "හරි හරි ".repeat(50),
    "Actual output": "hari hari ".repeat(50),
    "Status": "Fail",
    "Accuracy justification / Description": "System fails to handle repeated words for emphasis in long input.",
    "What is covered by the test": "Repeated word expressions; L (≥300 characters); Robustness validation"
  },
  {
    "TC ID": "Neg_Fun_008",
    "Test case name": "Numbers + special characters in long text",
    "Input length type": "S",
    "Input": "Mama passe phone eka gannavaa",
    "Expected output": "Mama passe phone eka gannavaa ",
    "Actual output": "මම පස්සෙ phone එක ගන්නවා",
    "Status": "Fail",
    "Accuracy justification / Description": "System fails to process long inputs with numbers and special characters correctly.",
    "What is covered by the test": "Punctuation / numbers; S (≤30 characters); Robustness validation"
  },

 

  // ---------------- Positive UI Test Cases ----------------
  {
    "TC ID": "Pos_UI_0001",
    "Test case name": "Sinhala output clears correctly when input is cleared",
    "Input length type": "S",
    "Input": "mata bada giniyi",
    "Expected output": "මට බඩ ගිනියි",
    "Actual output": "මට බඩ ගිනියි",
    "Status": "Pass",
    "Accuracy justification / Description": "Real-time output appears correctly.",
    "What is covered by the test": "Usability flow (real-time conversion); Simple sentence; S (≤30 characters); Real-time output update behavior"
  },
  {
    "TC ID": "Pos_UI_0002",
    "Test case name": "Asking for help",
    "Input length type": "M",
    "Input": "mmama jaya gannavaa mayi",
    "Expected output": "මම ජය ගන්නවා මයි",
    "Actual output": "මම ජය ගන්නවා මයි",
    "Status": "Pass",
    "Accuracy justification / Description": "Sentence transliterated correctly with proper spelling.",
    "What is covered by the test": "Input Type: Sentence / Grammar Focus: Daily activities / Length: Short / Quality: Accuracy"
  },
   {
    "TC ID": "Pos_UI_0003",
    "Test case name": "Greeting sentence",
    "Input length type": "S",
    "Input": "obata suBha anaagathayak",
    "Expected output": "ඔබට සුභ අනාගතයක්",
    "Actual output": "ඔබට සුභ අනාගතයක්",
    "Status": "Pass",
    "Accuracy justification / Description": "Sentence transliterated correctly with proper spelling.",
    "What is covered by the test": "Input Type: Sentence / Grammar Focus: Greetings / Length: Short / Quality: Accuracy"
  }, {
    "TC ID": "Pos_UI_0004",
    "Test case name": "Simple question",
    "Input length type": "S",
    "Input": "obata sathutuyidha dhaen?",
    "Expected output": "ඔබට සතුටුයිද දැන්?",
    "Actual output": "ඔබට සතුටුයිද දැන්?",
    "Status": "Pass",
    "Accuracy justification / Description": "Sentence transliterated correctly with proper spelling.",
    "What is covered by the test": "Input Type: Sentence / Grammar Focus: Greetings / Length: Short / Quality: Accuracy"
  }, {
    "TC ID": "Pos_UI_0005",
    "Test case name": "Future activity sentence",
    "Input length type": "S",
    "Input": "mama heta gedhara yanavaa",
    "Expected output": "මම හෙට ගෙදර යනවා",
    "Actual output": "මම හෙට ගෙදර යනවා",
    "Status": "Pass",
    "Accuracy justification / Description": "Sentence transliterated correctly with proper spelling.",
    "What is covered by the test": "Input Type: Sentence / Grammar Focus: Greetings / Length: Short / Quality: Accuracy"
  },

  // ---------------- Negative UI Test Cases ----------------
  {
    "TC ID": "Neg_UI_0001",
    "Test case name": "UI lag with long input",
    "Input length type": "L",
    "Input": "mama ".repeat(100),
    "Expected output": "Sinhala output updates without lag",
    "Actual output": "Lag observed",
    "Status": "Fail",
    "Accuracy justification / Description": "Long input causes UI lag.",
    "What is covered by the test": "Usability flow; L (≥300 characters); Real-time output update behavior"
  },{
    "TC ID": "Neg_UI_0002",
    "Test case name": "Incorrect Sinhala output",
    "Input length type": "S",
    "Input": "oyaa sahoodharayaa hamuvanna epaa? ",
    "Expected output": "oyaa sahoodharayaa hamuvanna epaa",
    "Actual output": "ඔයා සහෝදරයා හමුවන්න එපා?",
    "Status": "Fail",
    "Accuracy justification / Description": "Incorrect Sinhala output generated.",
    "What is covered by the test": "Daily language usage; Interrogative (question); S (≤30 characters); Real-time output update behavior"
  },{
    "TC ID": "Neg_UI_0003",
    "Test case name": "Incorrect Sinhala output",
    "Input length type": "S",
    "Input": "mama bonna yanavaa ",
    "Expected output": "mama bonna yanavaa",
    "Actual output": "මම බොන්න යනවා",
    "Status": "Fail",
    "Accuracy justification / Description": "Incorrect Sinhala output generated.",
    "What is covered by the test": "Daily language usage; Sentence structure; S (≤30 characters); Real-time output update behavior"
  },{
    "TC ID": "Neg_UI_0004",
    "Test case name": "No Sinhala output update",
    "Input length type": "S",
    "Input": " mama vaedata yanavaa, oyaata kohomadha?",
    "Expected output": "mama vaedata yanavaa, oyaata kohomadha?",
    "Actual output": "මම වැඩට යනවා, ඔයාට කොහොමද?",
    "Status": "Fail",
    "Accuracy justification / Description": "No update in Sinhala output despite input change.",
    "What is covered by the test": "Usability flow; S (≤30 characters); Real-time output update behavior"
  },

  
];

// Create workbook
const wb = XLSX.utils.book_new();
const ws = XLSX.utils.json_to_sheet(testCases);
XLSX.utils.book_append_sheet(wb, ws, "TestCases");

// Write the Excel file
XLSX.writeFile(wb, "IT23154612 - IT3040_TestCases.xlsx");
console.log("Excel file generated successfully!");

