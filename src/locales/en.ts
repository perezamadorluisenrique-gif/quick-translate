// The source of the message keys and the fallback language. Every other file in
// this folder must have exactly these keys and the same {placeholders}; the
// build fails on a missing or extra key and `tests/i18n.test.ts` checks the rest.
// Generated from obsidian-dev/tools/i18n/catalogs/<plugin>.txt by catalogs.mjs.
const en = {
  // Commands, the editor menu and the file menu
  'command.translateSelection': 'Translate selection',
  'command.translateSelectionTo': 'Translate selection into…',
  'command.translateSelectionReplace': 'Translate selection and replace it',
  'command.translateSelectionBelow': 'Translate selection and insert it below',
  'command.translateNote': 'Translate note into a new note',
  'command.translateNoteTo': 'Translate note into a new note in…',
  'menu.selectionInto': 'Translate selection into {language}',
  'menu.noteInto': 'Translate note into {language}',
  'picker.placeholder': 'Translate into… (now {language})',

  // Notices
  'notice.failed': 'The translation failed.',
  'notice.usedMyMemory': '{reason} Used MyMemory for this one.',
  'notice.selectFirst': 'Select the text to translate first.',
  'notice.translating': 'Translating…',
  'notice.noTextSelection': 'There is no text to translate in the selection.',
  'notice.changed': 'The text changed while it was being translated. Select it again.',
  'notice.alreadyBusy': '“{name}” is already being translated.',
  'notice.translatingNote': 'Translating “{name}”…',
  'notice.progress': 'Translating “{name}”… {done} of {total}',
  'notice.noTextNote': 'There is no text to translate in this note.',
  'notice.alreadyInLanguage': 'This note already seems to be in {language}. Choose another language with “{command}”.',
  'notice.translated': 'Translated into {language}: “{name}”.',
  'notice.copied': 'Copied.',
  'notice.copyFailed': 'Could not copy. Select the text and copy it.',

  // The translation window
  'modal.title': 'Translation',
  'modal.translateInto': 'Translate into',
  'modal.copy': 'Copy',
  'modal.insertBelow': 'Insert below',
  'modal.replace': 'Replace selection',
  'modal.translatingInto': 'Translating into {language}…',
  'modal.from': 'From {language} · ',
  'modal.viaMyMemory': ' (MyMemory, the first service failed)',

  // Services and actions
  'provider.google': 'Google Translate (no key, unofficial)',
  'provider.deepl': 'DeepL (your own key)',
  'provider.mymemory': 'MyMemory (no key, limited per day)',
  'action.popup': 'Show it in a window',
  'action.replace': 'Replace the selection',
  'action.below': 'Insert it below',

  // Settings
  'heading.translation': 'Translation',
  'heading.accounts': 'Accounts',
  'heading.results': 'Results',
  'setting.provider.name': 'Translation service',
  'setting.provider.desc': 'Google Translate needs no account but uses an unofficial web address that Google can change. DeepL needs your own key. MyMemory needs nothing and allows a limited amount of text a day. Your text is sent to the service you pick.',
  'setting.target.name': 'Translate into',
  'setting.target.desc': 'The language the translation comes out in. Each command also has a version that asks.',
  'setting.source.name': 'Translate from',
  'setting.source.desc': 'Leave on detect unless the service guesses the wrong language.',
  'setting.fallback.name': 'Retry with MyMemory',
  'setting.fallback.desc': 'When the service you picked is down or refuses a request, send that text to MyMemory instead. Turn off to send text only to the service you picked. A wrong DeepL key is never retried elsewhere.',
  'setting.deeplSecret.name': 'DeepL key',
  'setting.deeplSecret.desc': 'Stored in Obsidian’s secret storage, not in this plugin’s settings file. Free keys end in :fx.',
  'setting.email.name': 'MyMemory email',
  'setting.email.desc': 'Optional. MyMemory allows more text a day when it knows an address. It is sent with each request.',
  'setting.selectionAction.name': 'Translate selection',
  'setting.selectionAction.desc': 'What the command does with the translation. The window lets you copy it or choose another language first.',
  'setting.folder.name': 'Translated notes folder',
  'setting.folder.desc': 'New notes are created here. Empty puts each one beside its original.',
  'setting.openTranslatedNote.name': 'Open the translated note',
  'setting.openTranslatedNote.desc': 'Open a note in a new tab when it is made.',

  // Errors from the services
  'error.tooMany': '{service} says too many requests. Wait a minute and try again.',
  'error.refused': '{service} refused the request ({status}).',
  'error.status': '{service} answered with status {status}.',
  'error.network': 'Could not reach {service}. Check your connection.',
  'error.format': '{service} answered in a format this version does not know.',
  'error.formatTry': '{service} answered in a format this version does not know. Try another provider.',
  'error.deeplNoKey': 'Add your DeepL key in the settings first.',
  'error.deeplTarget': 'DeepL does not translate into {language}.',
  'error.deeplSource': 'DeepL does not read {language}.',
  'error.deeplRejected': 'DeepL rejected the key. Check it in the settings.',
  'error.deeplQuota': 'Your DeepL quota is used up for this period.',
  'error.deeplPair': 'DeepL could not translate that text between those languages.',
  'error.myMemoryQuota': 'MyMemory’s free daily limit is used up. Add an email in the settings for a larger one, or try again tomorrow.',
  'error.myMemoryFailed': 'MyMemory could not translate that: {text}',
  'error.incomplete': 'The translation came back incomplete.',
} as const;

export default en;
