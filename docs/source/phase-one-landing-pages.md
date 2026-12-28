# Moraine Systems | Phase 1 landing page copy

Prepared by KLARAI | 28 December 2026

## Implementation overview (not public copy)

Five landing pages agreed on 27 December. Each page contains its own metadata, hero, opening, explanatory sections, decision support, calls to action, contextual links and FAQs. Guides, comparison pages and additional free tools remain outside this phase.

The prior keyword plan assigned the following cluster totals. These are planning figures from the existing research, not fresh keyword measurements or a traffic forecast. The detailed keyword rows and agreed H1 wording could not be recovered in full, so the titles and section headings below are proposed editorial copy. Related keyword variants should be reconciled with the original spreadsheet before implementation.

| Page | URL | Keyword count | Combined monthly search volume |
|---|---|---:|---:|
| ChatGPT to Claude transfer | /transfer/chatgpt-to-claude | 36 | 7,640 |
| Claude conversation exporter | /export/claude-conversation | 19 | 5,310 |
| ChatGPT exporter | /export/chatgpt | 24 | 8,660 |
| Gemini exporter | /export/gemini | 14 | 4,600 |
| Gemini to Claude transfer | /transfer/gemini-to-claude | 8 | 970 |
| Total | | 101 | 27,180 |

Key product evidence: [Moraine Chrome Web Store listing](https://chromewebstore.google.com/detail/moraine-move-chats-betwee/njgdecnofmpfjffdohmliinohdpkjoaj), including the full conversation and Brief options, the review step, local browser handling, JSON Moraine Thread format, support for 25 AI websites and attachment caveats. The site itself could not be retrieved successfully during research and the extension was not operated end to end. Direct PDF, Markdown, Word, HTML and TXT downloads have not been confirmed as extension features. The copy explains real alternatives for these formats instead of promising unverified exports. All five new routes are intended destinations, not claimed to be live.

Use the exact Chrome Web Store link in each install button. The site navigation and links to /help and /privacy should be checked in the deployed repository. All internal phase links are absolute URLs to simplify implementation; render them as normal same site links. All content from each page's H1 through its FAQs is public copy. Metadata, visual notes and the final implementation checklist are not public copy.

# PAGE 1 | Transfer ChatGPT to Claude

URL: https://moraine.systems/transfer/chatgpt-to-claude

Canonical: https://moraine.systems/transfer/chatgpt-to-claude

SEO title: Transfer ChatGPT Chats to Claude | Moraine

Meta description: Move a ChatGPT conversation to Claude with Moraine. Bring your prompts, replies and project context into a new chat, review the transfer and continue working.

Primary intent: Transfer or import a ChatGPT conversation into Claude.

Related keyword themes: transfer ChatGPT to Claude, transfer memory from ChatGPT to Claude, move ChatGPT chats to Claude, import ChatGPT history into Claude, migrate ChatGPT conversation to Claude, switch from ChatGPT to Claude.

Visual note (not public): Use the existing two window handoff demo. Show an example source conversation, destination draft, Full and Brief, the attachment review and a visible unsent state. Use real captured UI or label an illustration as a demo. Do not show an attachment as transferred unless the shipped build did so.

## Public page copy

# Transfer ChatGPT chats to Claude

Continue a ChatGPT conversation in Claude without rewriting the original prompt, the decisions you made or the work you have already tried. Review the conversation before sending it to Claude.

[Add Moraine to Chrome](https://chromewebstore.google.com/detail/moraine-move-chats-betwee/njgdecnofmpfjffdohmliinohdpkjoaj)

Free to install. No Moraine account required for the extension. Transfers across 25 supported AI websites.

You have spent an afternoon working through a problem in ChatGPT. The first suggestion did not work, the second got you closer, and the third finally produced something worth keeping. Now you want Claude to review it.

The useful part of that conversation is everything that led to the current answer. How do you move it to Claude without starting the explanation again?

## Can you transfer a ChatGPT conversation to Claude?

Yes. You can bring the contents of a ChatGPT conversation into a new Claude chat using Moraine, a browser extension for carrying context between AI assistants. It prepares the conversation for the destination and lets you check it before pressing Send yourself.

Claude also has its own [memory import feature](https://support.claude.com/en/articles/12123587-import-and-export-your-memory-from-claude). That is useful for bringing over personal preferences and remembered information. It does not recreate your ChatGPT conversation history in Claude's sidebar.

## How to transfer a ChatGPT chat to Claude

### 1. Open the original conversation

Install [Moraine from the Chrome Web Store](https://chromewebstore.google.com/detail/moraine-move-chats-betwee/njgdecnofmpfjffdohmliinohdpkjoaj) and sign in to ChatGPT and Claude in Chrome. Find the ChatGPT conversation you want to continue.

### 2. Choose Claude as the destination

Open Moraine and select Claude using the available handoff controls. If you have both assistants open in separate Chrome windows, you can also use the drag interaction to move the selected conversation.

### 3. Decide how much context to carry

Use Full when earlier wording matters, such as a detailed specification or the exact sequence of debugging attempts. Use Brief when the conversation is long and you need the prompts, recent replies and selected details from earlier answers.

### 4. Check what Claude will receive

Review the proposed transfer and its attachments. A file mentioned in a conversation is not necessarily the file itself. If something important is missing, keep the original and add it to Claude separately.

### 5. Continue the conversation

Review the new Claude draft, add your next instruction and send it yourself. Ask Claude to use the conversation as background rather than assuming it knows the original ChatGPT chat.

For troubleshooting or the current list of participating assistants, visit [Moraine Help](https://moraine.systems/help).

## What actually transfers from ChatGPT?

| Content | What to expect |
|---|---|
| Your prompts | Included in the carried conversation |
| ChatGPT replies | Full mode carries the transcript; Brief retains selected reply content |
| Code, tables and lists | Brief is designed to keep these useful details from older replies |
| Uploaded files and images | Check the transfer review; some files may require manual reattachment |
| Saved account memory | Use Claude's own memory import feature for account preferences |
| Projects, settings and subscription | Remain with the original service |

For example, if a ChatGPT thread contains a database migration, Claude needs to know which schema you started with, which change failed and what constraints still apply. Pasting only the final SQL answer leaves out information the next model may need to evaluate it.

## Transferring ChatGPT memory vs transferring a chat

Memory and chat history describe different things.

ChatGPT memory can contain preferences such as your preferred writing tone, the coding languages you use or the kind of work you do. OpenAI explains what memory can retain in its [ChatGPT memory documentation](https://help.openai.com/en/articles/8590148-memory-in-chatgpt).

A conversation is the record of a particular task. It may contain prompts, revisions, examples, code and decisions you want to use again.

If you are moving to Claude permanently, start with Claude's [official memory import](https://claude.com/import-memory) and inspect the resulting memory. Use Moraine separately to bring across the specific conversations that are still useful.

## Which transfer method should you use?

| Your goal | Suitable method |
|---|---|
| Continue a detailed conversation in Claude | Moraine Full |
| Give Claude the important parts of a long thread | Moraine Brief |
| Carry account preferences into Claude memory | Claude memory import |
| Download an archive of ChatGPT account data | OpenAI data export |
| Ask Claude about one paragraph | Copy and paste that passage |

OpenAI provides a [data export for eligible ChatGPT accounts](https://help.openai.com/en/articles/7260999-exporting-your-chatgpt-history-and-data). It is useful for retaining an account archive. If you are working on one conversation today, an account export is more material than you need and is not a native Claude history import.

## When a full conversation is worth keeping

### For developers

A debugging conversation may contain a stack trace, previous patches and environment details. Carry these into Claude so you can ask about the next step without supplying the same background repeatedly. Remove real API keys or credentials before transferring.

### For researchers

Move a research discussion containing the original question, the sources you considered and the approaches you rejected. Ask Claude to check the reasoning and verify important citations from their original sources.

### For writing and planning

Bring an existing draft, the feedback you gave and the decisions about tone or audience. Claude can then work from that context instead of guessing what the earlier conversation established.

## What if your ChatGPT conversation is very long?

Start with Brief when you only need the direction of the work. It applies rules to shorten older replies while retaining material such as lists, tables and code.

Choose Full if earlier responses contain wording, evidence or requirements you cannot afford to lose. A full transcript can still exceed the destination's practical limits. Check Claude's draft, remove unrelated turns where appropriate and split a lengthy task into smaller pieces if necessary.

Neither mode guarantees that Claude will remember or correctly interpret everything. Give it a precise next instruction and verify the result.

## Save the conversation or continue working?

If you need a file for your notes or a backup rather than a new Claude conversation, read about [exporting a ChatGPT conversation](https://moraine.systems/export/chatgpt). If you want to take a conversation out of Claude later, see the [Claude conversation exporter](https://moraine.systems/export/claude-conversation).

Switching from Google Gemini instead? Use the [Gemini to Claude transfer](https://moraine.systems/transfer/gemini-to-claude).

## Keep control of what you send

Moraine's extension listing describes conversation handling in the browser and requires you to approve what goes into the destination. Claude receives the material only when you send the prepared message.

Review the destination provider's policies before moving sensitive work. Files or conversation text sent to another provider are subject to that provider's terms and privacy controls.

[Read Moraine's privacy policy](https://moraine.systems/privacy)

## Pick up the conversation in Claude

Open a ChatGPT conversation, choose Claude, and take one more look at what will travel before sending it. You can keep working without retyping the decisions you already made.

[Add Moraine to Chrome](https://chromewebstore.google.com/detail/moraine-move-chats-betwee/njgdecnofmpfjffdohmliinohdpkjoaj)

## Frequently asked questions

### Can I import all my ChatGPT chats into Claude?

Claude does not offer native import of another provider's conversation history, according to its [getting started documentation](https://support.claude.com/en/articles/8114491-get-started-with-claude). Moraine carries individual conversations into new chats. Use OpenAI's official data export for retaining your account archive.

### How do I transfer memory from ChatGPT to Claude?

Ask ChatGPT for the preferences and background you want to preserve, review the text, then use [Claude's memory import instructions](https://support.claude.com/en/articles/12123587-import-and-export-your-memory-from-claude). For the contents of an active chat, transfer the conversation separately with Moraine.

### Does transferring a chat delete it from ChatGPT?

No. Carrying the conversation into Claude does not require deleting the original. You can keep the source conversation available in ChatGPT and continue in Claude using the copy of its context.

### Can I transfer a ChatGPT chat with a PDF or image?

Review the attachments in Moraine before confirming. Attachment handling can differ by source and destination. If the original document is missing, download it from its original location and add it to Claude manually. See [supported Claude file types](https://support.claude.com/en/articles/8241126-upload-files-to-claude).

### Will Claude remember the context in future chats?

A conversation transfer supplies background to the new chat. It is separate from Claude's account memory and does not guarantee recall in unrelated conversations. Use Claude's own memory or project features when you want information available beyond the current chat.

### Do I need a ChatGPT or Claude paid plan?

Moraine's Chrome extension is available without a separate Moraine account. Access to ChatGPT or Claude features, file uploads and usage allowances depends on the respective service and plan. Check the extension listing for current Moraine plan details.

### Can I transfer ChatGPT chats without a public share link?

Yes. Moraine works with the conversation you have open in your browser. You do not need to create a public share link solely for the handoff.

### Is Moraine an official ChatGPT or Claude extension?

No. [Moraine](https://moraine.systems/) is an independent product. It is not affiliated with or endorsed by OpenAI or Anthropic.

# PAGE 2 | Claude conversation exporter

URL: https://moraine.systems/export/claude-conversation

Canonical: https://moraine.systems/export/claude-conversation

SEO title: Claude Conversation Exporter | Save Claude Chats

Meta description: Export a Claude conversation with Moraine Thread, keep a reusable copy of your chat, or learn how to save Claude conversations as PDF and Markdown.

Primary intent: Save or export an individual Claude conversation.

Related keyword themes: Claude conversation exporter, export Claude chat, download Claude conversation, Claude chat export, save Claude chat as PDF, Claude to Markdown, Claude chat history export.

Visual note (not public): Show an authentic exported Moraine Thread and a readable excerpt beside it. Include a visible distinction between export to a structured file and handoff to a new assistant. Only display file format buttons actually present in the tested release.

## Public page copy

# Claude conversation exporter

Save the Claude conversations you want to keep. Export a chat as a Moraine Thread for reuse, or carry its context into another supported AI assistant.

[Add Moraine to Chrome](https://chromewebstore.google.com/detail/moraine-move-chats-betwee/njgdecnofmpfjffdohmliinohdpkjoaj)

A conversation can start as a quick question and turn into a detailed technical plan. By the time the work is finished, the thread contains the original brief, feedback, alternative approaches and a final answer.

You could copy the last reply into a document. Sometimes that is enough. But what if you need the whole discussion later?

## How can you export a Claude conversation?

To save an individual Claude chat for reuse, open it in Chrome and use Moraine to save a Moraine Thread, a structured JSON format for AI conversations. It is useful when the context of a task matters as much as the final response.

For a readable PDF, use a document or browser print workflow. To obtain your entire account archive, use [Claude's official data export](https://support.claude.com/en/articles/9450526-export-your-claude-data).

## Export a single Claude chat with Moraine

1. Install [Moraine](https://chromewebstore.google.com/detail/moraine-move-chats-betwee/njgdecnofmpfjffdohmliinohdpkjoaj) in Chrome.
2. Open the conversation you need on Claude.
3. Open the Moraine extension and locate its save as Moraine Thread option.
4. Save the conversation and check the resulting file against the original.
5. Retain any original files that the exported record does not contain.

Use the complete conversation when you need a record of the discussion, not a shortened version. If you are continuing the task in another AI, choose Full or Brief according to how much context is useful for the next step.

## Choose the right format for your Claude conversation

| Format or method | Best use | What to check |
|---|---|---|
| Moraine Thread (JSON) | A reusable structured conversation file | Confirm the messages and references you need are present |
| PDF | A readable copy for a colleague or an archive | Inspect page breaks, code and tables |
| Markdown | Editing a text document, code notes or a knowledge base | Preserve headings and code fences |
| Shared Claude link | Letting someone read a snapshot | Check access and sensitive content |
| Claude account export | Retaining account data and conversation history | Store the archive securely |

Moraine Thread is the supported structured file format described in [Moraine's extension listing](https://chromewebstore.google.com/detail/moraine-move-chats-betwee/njgdecnofmpfjffdohmliinohdpkjoaj). The PDF and Markdown workflows below are alternatives when you need those particular formats.

## How to export a Claude conversation as PDF

For a text conversation, you can try Chrome's print function. Open the chat, use Command + P on a Mac or Ctrl + P on Windows, select the PDF destination, then review the preview.

If the preview misses part of the conversation or cuts off a long code block, copy the relevant conversation into a document editor and save the finished document as a PDF instead. Check that your prompts and Claude's answers are clearly separated.

See [Chrome's printing instructions](https://support.google.com/chrome/answer/1069693) for the browser controls.

A PDF is a good reading copy, but it is not the same as a reusable structured conversation. Keep a separate record if you expect to continue the work.

## How to save Claude chats as Markdown

Markdown is useful for software documentation and notes because it represents headings, lists, links and code with plain text.

You can copy the required conversation into a text editor, label the speaker for each turn and format the text as Markdown. Save it with a .md extension. Make sure nested code fences and long tables are intact before you commit or share the file.

For a reusable conversation with the message structure intact, consider the Moraine Thread export instead of manually rebuilding every turn.

## What about Claude artifacts and uploaded documents?

A chat may refer to a spreadsheet, a PDF, an artifact or a code file without containing the original asset. Keep the underlying files from their original locations.

Before relying on any exported conversation, check:

1. Whether the final answer and earlier prompts are present.
2. Whether code and tables are usable in your destination format.
3. Whether important images are actually included.
4. Whether linked artifacts are still accessible.
5. Whether a confidential attachment should be excluded.

Claude's own [data export documentation](https://support.claude.com/en/articles/9450526-export-your-claude-data) explains that its account archive does not include original uploaded files and may represent artifacts through links. Do not treat a transcript as a complete backup of every asset.

## Exporting a chat vs sharing your Claude conversation

A shared link makes a snapshot available through Claude. Anthropic describes the visibility and behavior in its [chat sharing documentation](https://privacy.claude.com/en/articles/10593882-share-and-unshare-chats).

A saved file is more useful when you want a separate copy to organise, read or process later. If a work conversation contains private information, review the material before sharing either a link or a downloaded file.

## Download your entire Claude history

If your goal is to back up your account rather than save one conversation, open Claude on the web or desktop, go to Settings, then Privacy, and request the data export.

Claude sends the download information to your account email. The available data and organization controls can differ by plan. Read the [official export instructions](https://support.claude.com/en/articles/9450526-export-your-claude-data) before relying on the archive.

A bulk archive is not necessary each time you finish a useful conversation. An individual export is easier to associate with a particular project.

## Move a Claude conversation to another assistant

Keep the original discussion available when you want a second interpretation. Open your Claude thread in Moraine, select a supported destination, review the contents and send the prepared message yourself.

If you are currently bringing work into Claude, see how to [transfer ChatGPT chats to Claude](https://moraine.systems/transfer/chatgpt-to-claude) or [transfer Gemini chats to Claude](https://moraine.systems/transfer/gemini-to-claude).

You can also [export ChatGPT chats](https://moraine.systems/export/chatgpt) or [save Gemini conversations](https://moraine.systems/export/gemini) with the same approach to keeping reusable context.

## Save only what you need

Name the exported conversation after the task and store it with the corresponding project. Keep important attachments beside the export and remove secrets or customer information where appropriate.

Moraine's extension listing describes local conversation handling, and you remain in control of whether a transfer is sent. Read the [privacy policy](https://moraine.systems/privacy) and [help documentation](https://moraine.systems/help).

## Keep your useful Claude conversations

Save a conversation when the discussion is worth keeping, whether you plan to revisit it next week or carry its context to another AI assistant.

[Add Moraine to Chrome](https://chromewebstore.google.com/detail/moraine-move-chats-betwee/njgdecnofmpfjffdohmliinohdpkjoaj)

## Frequently asked questions

### Can you export a single conversation from Claude?

Yes. Moraine offers the Moraine Thread format for saving a conversation from a supported assistant. Open the individual Claude conversation and check the exported file. For a complete account archive, use Claude's own export process instead.

### Can I download a Claude conversation as a PDF?

You can try printing the chat to PDF from your browser or copy the conversation into a document editor and save it as PDF. Inspect the output to make sure all the relevant turns are present. Moraine Thread is a separate JSON format.

### Can I export Claude to Markdown?

You can save the relevant conversation in a Markdown document using a text editor. Preserve speaker labels and check code and tables. Use Moraine Thread if your main goal is retaining message structure for reuse rather than producing an editable Markdown document.

### Can I export Claude Code sessions?

This page covers conversations open in the supported Claude web assistant. Do not assume terminal sessions, local Claude Code history or every Cowork workspace can be captured by the browser extension. Use the respective product's export or local session facilities when available.

### Does a Claude export include artifacts and files?

It depends on the export method. A conversation record may include text and references without the original uploaded documents, generated assets or working files. Save the original files separately and inspect the exported result.

### Can I share a Claude conversation without publishing a link?

A local file can be shared directly with someone you trust. You do not have to create a public Claude snapshot to keep a copy. Consider the sensitivity of the conversation before sharing a file or link.

### Is the Claude conversation exporter free?

The Moraine Chrome extension is listed as free to install. Check the [current extension listing](https://chromewebstore.google.com/detail/moraine-move-chats-betwee/njgdecnofmpfjffdohmliinohdpkjoaj) for plan limits and optional paid features.

### Can I restore an exported conversation to Claude's sidebar?

A saved file is not a native Claude history import. You can provide its contents as background in a new conversation if needed, but it does not recreate the original chat entry or its account settings.

# PAGE 3 | ChatGPT exporter

URL: https://moraine.systems/export/chatgpt

Canonical: https://moraine.systems/export/chatgpt

SEO title: ChatGPT Exporter | Save & Export ChatGPT Chats

Meta description: Save an individual ChatGPT chat as a reusable conversation file with Moraine. Compare chat export, PDF, Markdown, shared links and account data downloads.

Primary intent: Export a ChatGPT conversation.

Related keyword themes: ChatGPT exporter, ChatGPT conversation exporter, download ChatGPT chat, ChatGPT export conversation, ChatGPT to PDF, ChatGPT to Markdown, save ChatGPT conversation, download ChatGPT chat using link, export ChatGPT history, ChatGPT exporter Chrome extension.

Visual note (not public): Display a real source conversation, a Moraine Thread file preview showing message roles, and the new chat transfer option. Do not label PDF and Markdown as native export controls. Include a table of formats below the hero.

## Public page copy

# ChatGPT conversation exporter

Save the conversation behind an answer, not just the answer itself. Keep a reusable ChatGPT conversation file or bring its context into another supported AI assistant.

[Add Moraine to Chrome](https://chromewebstore.google.com/detail/moraine-move-chats-betwee/njgdecnofmpfjffdohmliinohdpkjoaj)

Think about the last time you used ChatGPT to plan something. You probably gave it a vague starting point, corrected a few suggestions and gradually arrived at an answer that worked for you.

When you copy the final reply into a document, the decisions made along the way disappear.

If you need to keep a useful ChatGPT conversation, there are several ways to export it. The right method depends on whether you want to read it, edit it, archive it or continue working from it.

## How do you export a ChatGPT conversation?

Open the conversation in Chrome and save it as a Moraine Thread using the Moraine extension. The structured JSON file is designed to retain reusable conversation content. For a document you can read or print, use the PDF or Markdown methods below.

If you need all the history from your account, use [OpenAI's official data export](https://help.openai.com/en/articles/7260999-exporting-your-chatgpt-history-and-data).

## How to save a single ChatGPT conversation

### 1. Install Moraine

Get the [Chrome extension](https://chromewebstore.google.com/detail/moraine-move-chats-betwee/njgdecnofmpfjffdohmliinohdpkjoaj) and open ChatGPT in your browser.

### 2. Find the chat

Open the conversation you want to save. Check that you are on the correct branch if you have edited earlier messages and generated alternatives.

### 3. Save the conversation

Open Moraine and choose its save as Moraine Thread option. This gives you a conversation file rather than relying on a public share link.

### 4. Verify the export

Check that the saved record contains the expected prompts and replies. Store it alongside any original documents or images that are important to the work.

If you mainly want to continue the discussion, you can select another supported AI assistant and review a prepared handoff instead.

## What are your ChatGPT export options?

| Option | Use it when |
|---|---|
| Moraine Thread | You want structured conversation content for future reuse |
| PDF | You need a reading copy or printable document |
| Markdown | You want to edit the text, documentation or code in a notes app |
| Plain text | You need a simple record without complex formatting |
| Shared link | You want someone to see the ChatGPT snapshot |
| OpenAI account export | You want a broad archive of your account data |

A PDF or plain text file can be helpful when you will not use the conversation with another tool. The Moraine Thread format is the better starting point when the conversation structure is useful.

## How to export a ChatGPT conversation as PDF

To keep a reading copy, try printing the chat page to PDF. Open the conversation, press Command + P on macOS or Ctrl + P on Windows, and choose the PDF destination. See [Chrome's print help](https://support.google.com/chrome/answer/1069693).

Read the preview before saving. Very long or dynamically loaded chats may print incompletely, and wide tables or code can get cut off.

For an important document that needs cleaner formatting, copy the conversation into Word or Google Docs, add clear labels for each speaker, and save that document as PDF.

## How to export a ChatGPT conversation to Markdown

Markdown is a useful choice for documentation, study notes and conversations with code snippets.

Copy the conversation into a text editor, preserve the order of questions and answers, and use headings or labels to distinguish the speakers. Keep fenced code blocks, table syntax and source links intact. Save the file with the .md extension.

If you need the underlying conversation structure rather than just editable text, save it as a Moraine Thread instead. The two formats serve different purposes.

## Can you download a ChatGPT chat using a share link?

You can open an accessible ChatGPT share link and save the visible content using a browser or document workflow. A share link is a snapshot, not automatically an exported document or a complete account backup.

Review [OpenAI's sharing documentation](https://help.openai.com/en/articles/7925741-sharing-conversations-and-scheduled-tasks-in-chatgpt) before creating or distributing a link. Access depends on the sharing settings and workspace restrictions.

If the source chat is yours and already open, Moraine can use it for a handoff without requiring you to create a public link. Do not assume the extension can extract every public link or a conversation you cannot access.

## How to export all ChatGPT conversations

For a complete account archive, use ChatGPT's built in export rather than an individual chat exporter.

On the web, sign in to ChatGPT, open Settings, find Data controls, then request Export data and confirm the request. Follow [OpenAI's export instructions](https://help.openai.com/en/articles/7260999-exporting-your-chatgpt-history-and-data) to retrieve the files when they are ready.

The export is subject to account and workspace availability. It is appropriate for a personal archive, but you still need to locate the conversation you wish to reuse.

## What should a useful ChatGPT export contain?

If you are retaining a conversation about a real task, the final answer alone may not be enough.

A useful record might include the original question, the constraints you supplied, the relevant replies, corrections and the resulting decision. For coding or research, retain any code and source links required to make sense of the work.

Check that uploaded documents, generated images or external links remain available. A reference to a file is different from an actual copy of that file. Save original assets separately when needed.

If your objective is long term storage, name the file after the task rather than using a generic chat title. Store important files with it. Remove sensitive credentials and unnecessary personal details before sharing it.

## When to choose export and when to choose transfer

Export a conversation when you need to store or reuse its content later. Transfer it when there is something you want to do with another assistant right now.

For example, if ChatGPT has drafted a project proposal and you want Claude to review the budget assumptions, carry the conversation into Claude so it can see the earlier decisions. Follow the [ChatGPT to Claude transfer](https://moraine.systems/transfer/chatgpt-to-claude).

If your original conversation was on another assistant, see our [Claude conversation exporter](https://moraine.systems/export/claude-conversation) or [Gemini exporter](https://moraine.systems/export/gemini).

## Is your conversation saved publicly?

A saved local conversation file does not need a publicly shared ChatGPT URL. Moraine's listing describes processing chats in the browser and requires the user to send a prepared handoff manually.

Any file you save must still be stored and shared carefully. If you transfer the conversation to another AI, that provider receives the content you decide to send.

Read [Moraine's privacy policy](https://moraine.systems/privacy) or visit [Help](https://moraine.systems/help) for more information.

## Save the conversation while it is still useful

Keep a copy of the conversation that led you to the answer. If you want to continue with another assistant, use a reviewed handoff instead of pasting the pieces one by one.

[Add Moraine to Chrome](https://chromewebstore.google.com/detail/moraine-move-chats-betwee/njgdecnofmpfjffdohmliinohdpkjoaj)

## Frequently asked questions

### Can you export one ChatGPT conversation instead of all conversations?

Yes. Moraine's structured conversation export is designed for saving a chat from a supported assistant. You can also copy or print an individual conversation. OpenAI's native data export is more suitable for obtaining a broad archive.

### What is a ChatGPT exporter extension?

It is a browser extension that helps you save conversation content from ChatGPT without manually gathering every message. Different exporters support different file formats. Moraine supports a structured Moraine Thread file and handoffs between supported AI assistants.

### How do I save ChatGPT as a PDF?

Open the conversation, use your browser's print controls and choose the PDF destination. Inspect the preview to catch missing content. Alternatively, copy the conversation into a document editor and save it as PDF.

### Can I download ChatGPT chat history without using an extension?

Yes. OpenAI offers a data export for eligible accounts. Request it in ChatGPT's data settings and follow the instructions from OpenAI. This is a broader account export rather than a workflow for saving one conversation at a time.

### How do I download a ChatGPT conversation as Markdown?

Copy the conversation into a text editor, distinguish the speakers, retain the headings and code fences, and save it with the .md extension. Make sure you have copied all the turns that you need.

### Can I export a ChatGPT conversation from a link?

If you have permission to view the shared snapshot, you can open it and save the visible content manually. Moraine's documented workflow uses an open supported chat. It should not be treated as a downloader for arbitrary shared URLs.

### Will my uploaded files be part of the exported conversation?

That depends on the format and capture behavior. An exported reference or filename does not guarantee that the original attachment is embedded. Retain the original documents and verify the output before depending on it.

### Can I move my exported ChatGPT chat to Claude?

You can provide the exported context in a new Claude conversation, or use Moraine to prepare a direct handoff from the open ChatGPT thread. This does not restore the chat as a native entry in Claude's previous conversation history.

### Does exporting a ChatGPT chat delete the original?

No. Saving conversation content creates a separate record. Your original ChatGPT chat remains where it was unless you delete it yourself or it is affected by the service's retention settings.

### Is Moraine affiliated with OpenAI?

No. [Moraine](https://moraine.systems/) is an independent browser extension, not an official OpenAI product.

# PAGE 4 | Gemini exporter

URL: https://moraine.systems/export/gemini

Canonical: https://moraine.systems/export/gemini

SEO title: Gemini Exporter | Save & Export Gemini Chats

Meta description: Save a Gemini conversation as a Moraine Thread, transfer its context to another AI, or learn how to export Gemini chats to PDF, Markdown and Google Docs.

Primary intent: Export a standalone Google Gemini conversation.

Related keyword themes: Gemini exporter, export Gemini chat, download Gemini conversation, export Gemini to PDF, Gemini to Markdown, save Gemini chat history, export Gemini conversation to Google Docs, Gemini conversation exporter.

Visual note (not public): Use a real Gemini thread with Google Docs export distinguished from the Moraine Thread option. Show a small, readable export excerpt. Confirm actual source platform capture for long chats and attachments.

## Public page copy

# Gemini conversation exporter

Save a useful Google Gemini conversation as a reusable file, or bring it into another AI assistant with the questions and replies that shaped your work.

[Add Moraine to Chrome](https://chromewebstore.google.com/detail/moraine-move-chats-betwee/njgdecnofmpfjffdohmliinohdpkjoaj)

Suppose you have used Gemini to review a set of research notes. The first reply gives you a useful direction. You ask several follow up questions, clarify the source material, and refine the conclusion.

Sending the final response to Google Docs may be enough for a report. But if you want to preserve how you arrived at that conclusion, you need the conversation.

## How do you export a Gemini conversation?

To keep an individual Gemini chat in a reusable structured format, open it in Chrome and save a Moraine Thread using Moraine.

For a response you intend to edit in a document, Gemini has its own [export to Google Docs option](https://support.google.com/gemini/answer/14184041). For a larger backup of account activity, use [Google Takeout](https://support.google.com/gemini/answer/16920332).

## How to save an individual Gemini chat with Moraine

1. Install [Moraine for Chrome](https://chromewebstore.google.com/detail/moraine-move-chats-betwee/njgdecnofmpfjffdohmliinohdpkjoaj).
2. Sign in to Gemini on the web and open the chat you want to keep.
3. Open Moraine and choose its Moraine Thread save option.
4. Check that the resulting file contains the conversation content you need.
5. Save the original source documents separately if they matter to the project.

You do not need to create a public Gemini share link just to keep your own conversation content.

If your next step is to work from a different assistant, you can prepare a transfer instead of saving the conversation for later.

## Which Gemini export method fits your work?

| Method | Suitable for |
|---|---|
| Moraine Thread | Retaining a reusable record of a supported conversation |
| Export to Google Docs | Editing or sharing a Gemini response in a document |
| Google Docs to PDF | Saving a readable response as a PDF document |
| Manually saved Markdown | Keeping editable text and code in a notes or development workflow |
| Google Takeout | Downloading account data and available Gemini activity |
| Gemini shared link | Giving others access to a snapshot of a conversation |

A Gemini response is only one turn in a potentially long discussion. Before choosing a format, decide whether you need that one response or the exchange that produced it.

## How to export Gemini to Google Docs

If you are preparing a document, Gemini's native export can be useful. Locate the response you want, open its sharing and export controls, then select the Google Docs option if available.

This creates a document in your Google Drive. You can edit it, add your own headings and share it as needed. See [Google's Gemini export documentation](https://support.google.com/gemini/answer/14184041) for current options.

An individual response export may not contain earlier prompts and replies. Add them yourself if a complete record of the conversation is important.

## How to save a Gemini chat as PDF

For a single response, export it to Google Docs and use the document editor to download a PDF.

For a conversation, you can try Chrome's print function. Use Command + P on Mac or Ctrl + P on Windows, choose the PDF destination and inspect all pages. Follow the [Chrome printing guide](https://support.google.com/chrome/answer/1069693).

If the conversation is partially loaded, the preview may not include every turn. For a lengthy chat, assemble the necessary material in a document before saving and make sure the final PDF is readable.

## How to export Gemini chats to Markdown

If you are keeping a set of research or developer notes, copy the conversation into a text editor and organise it into Markdown.

Separate your questions from Gemini's answers. Keep the code fences around code, use headings for the major topics, and retain source links. Save the text with a .md extension.

When your priority is keeping the original message structure for a future handoff, use Moraine Thread instead. Moraine Thread is a structured JSON format rather than a Markdown document.

## How to download Gemini chat history with Google Takeout

Google offers a way to retrieve available Gemini data through Takeout. Open [Google Takeout](https://takeout.google.com/) while signed in to the relevant account and select the applicable data settings for Gemini or Gemini activity.

The choices for saved conversations, activity and custom Gems are not identical. Follow [Google's Gemini data download instructions](https://support.google.com/gemini/answer/16920332) and check the resulting archive.

If you need only one discussion, a full account download may collect more data than your task requires.

## What happens to code, images and sources?

Gemini conversations can include generated code, links, uploaded documents, screenshots and other rich content.

Keep the original files alongside the exported conversation. In particular, verify that the code is usable, the cited source links can still be opened and the documents mentioned in the chat are actually available.

A code block copied as text is normally editable. An image within a PDF may be readable without being reusable as an original image file. A file reference in JSON may not include the file itself.

Before sending the exported work to another assistant, check the attachments and remove any information you do not have permission to share.

## Do you need a Gemini public link to export a chat?

No. Saving a conversation you already have open does not require a public share URL.

Gemini also supports sharing conversations through links. Google explains that anyone with an accessible public link may read the shared conversation in its [chat sharing documentation](https://support.google.com/gemini/answer/13743730). Review your contents and the sharing options before using one.

Keep a local copy if you are saving private project notes rather than sharing them with an audience.

## Move from Gemini to another AI assistant

If you are working on a proposal in Gemini and want Claude to evaluate the reasoning, export the background or transfer the conversation directly with Moraine.

Our [Gemini to Claude page](https://moraine.systems/transfer/gemini-to-claude) explains how to carry the conversation into a new Claude chat and review it before sending.

For other source assistants, read about [exporting ChatGPT conversations](https://moraine.systems/export/chatgpt) and [saving Claude conversations](https://moraine.systems/export/claude-conversation).

## Keep the record in the right place

A copy saved on your device should be treated like the original conversation. Store it safely and remove sensitive content when you no longer need it.

Moraine describes local browser handling for conversations. If you prepare a transfer, inspect the material before sending it because the destination assistant's own policies apply after the content is submitted.

[Read Moraine's privacy policy](https://moraine.systems/privacy) or [visit Help](https://moraine.systems/help).

## Save a Gemini conversation you want to revisit

Keep the useful parts of the discussion available for another task. Save a structured conversation file, or move the context into a supported assistant and continue from there.

[Add Moraine to Chrome](https://chromewebstore.google.com/detail/moraine-move-chats-betwee/njgdecnofmpfjffdohmliinohdpkjoaj)

## Frequently asked questions

### Can I export an entire Gemini conversation?

You can save the content of an individual supported Gemini conversation using Moraine Thread. Google also provides sharing, response export and account data download options. Check the method you use to ensure it retained every turn you actually need.

### Can I download Gemini chat as PDF?

Yes. Export a supported response to Google Docs and download the document as PDF, or try saving the chat through your browser's print dialog. Review the PDF because chat pages may load content dynamically.

### How do I save an individual Gemini conversation to Google Docs?

Locate a Gemini response and use its export to Google Docs option if available. This saves that response as a document. For the entire exchange, assemble the additional turns in the document yourself if necessary.

### Is there a way to export Gemini to Markdown?

You can copy conversation text into a Markdown editor and preserve headings, code, links and speaker labels. Save it as a .md file. Moraine's verified structured export format is Moraine Thread JSON.

### Does Google Takeout download Gemini chat history?

Google provides a Gemini data download workflow through Takeout, including available Gemini activity. The data selections matter: Gems and Gemini activity are different categories. Review [Google's instructions](https://support.google.com/gemini/answer/16920332) and check the archive before relying on it.

### Will my Gemini conversation export contain images?

Not necessarily. Some methods preserve visible images or references, while others keep only text or metadata. Save original images and documents separately, and verify what the chosen export actually contains.

### Can I use the Gemini exporter without making my chat public?

Yes. Moraine works with a supported conversation you have open. You do not need to create a public link simply to save or transfer its content.

### Can I transfer Gemini conversations to Claude?

Yes. Moraine prepares a new Claude chat using content from your open Gemini conversation. Review the transfer, reattach any missing files, add the next instruction and submit it yourself.

### Is Moraine an official Gemini extension?

No. [Moraine](https://moraine.systems/) is an independent browser extension and is not affiliated with or endorsed by Google.

# PAGE 5 | Transfer Gemini to Claude

URL: https://moraine.systems/transfer/gemini-to-claude

Canonical: https://moraine.systems/transfer/gemini-to-claude

SEO title: Transfer Gemini Chats to Claude | Moraine

Meta description: Move an individual Google Gemini conversation to Claude with Moraine. Bring the earlier prompts and replies, review attachments, and continue the same work.

Primary intent: Move an existing Google Gemini chat into Claude.

Related keyword themes: transfer Gemini to Claude, how to transfer chats from Gemini to Claude, migrate Gemini chat to Claude, import Gemini chat history into Claude, move Gemini conversation to Claude, transfer Gemini memory to Claude.

Visual note (not public): Capture a real Gemini to Claude handoff using a harmless example research or product planning conversation. Show a source link, the chosen transfer mode and the destination review. Include any required manual file attachment in the demo rather than hiding it.

## Public page copy

# Transfer Gemini chats to Claude

Bring a Google Gemini conversation into Claude with its prompts, replies and relevant background. Check the transfer before sending it, then continue the work in a new chat. Moraine supports transfers across 25 AI websites.

[Add Moraine to Chrome](https://chromewebstore.google.com/detail/moraine-move-chats-betwee/njgdecnofmpfjffdohmliinohdpkjoaj)

Imagine you have been using Gemini to compare research papers. You have already decided which papers are relevant, saved some extracts and asked why two authors reached different conclusions.

You want Claude to look at the same problem from another angle. Rebuilding the full discussion would take longer than the question you want to ask.

## Can you transfer a Gemini conversation to Claude?

Yes. Moraine lets you carry the content of an open Gemini conversation into a new Claude chat. It prepares the conversation for review before you send it.

This is useful for continuing an individual task. It does not migrate your Gemini account or restore all your previous chats in Claude. Anthropic explains the distinction between account memory and conversation history in its [Claude getting started documentation](https://support.claude.com/en/articles/8114491-get-started-with-claude).

## How to transfer Gemini chats to Claude

### 1. Open Gemini and Claude

Install [Moraine for Chrome](https://chromewebstore.google.com/detail/moraine-move-chats-betwee/njgdecnofmpfjffdohmliinohdpkjoaj). Sign in to Gemini and Claude on the web and open the Gemini conversation you want to move.

### 2. Set Claude as the destination

Open Moraine, choose Claude using the handoff controls, or drag the Moraine panel onto the other assistant's window if you are using the drag interaction.

### 3. Choose Full or Brief

Choose Full if Claude needs the original wording and previous replies. Brief can be useful for a long research session where only the recent answers and important material from older ones are needed.

### 4. Review the context and attachments

Read the transfer review. Make sure the material Claude needs is present and exclude anything you should not share. If an uploaded document is absent, attach it manually in Claude.

### 5. Send the next question

Check the prepared Claude message and say what you want to happen next. Submit it yourself after you are satisfied with the contents.

Visit [Moraine Help](https://moraine.systems/help) if you cannot locate an option or need to verify assistant support.

## What context can you bring from Gemini?

| Conversation content | How to handle it |
|---|---|
| Your questions and clarifications | Carry the conversation using Full or Brief |
| Gemini's earlier answers | Full keeps the transcript; Brief keeps selected content |
| Code and comparison tables | Check that relevant content appears in the prepared message |
| Source links | Verify that the citations remain usable |
| Uploaded files or pictures | Inspect attachments and add missing originals |
| Gemini preferences and saved memory | Use Claude's native memory import |
| Other Gemini chats and account settings | Remain with the source account |

Claude will interpret the material it receives as input. It does not inherit Gemini's hidden processing, tool access, account permissions or connected Google services.

## Transfer Gemini memory or transfer a Gemini conversation?

If you want Claude to know your usual writing preferences, professional background or recurring interests, use [Claude's memory import](https://support.claude.com/en/articles/12123587-import-and-export-your-memory-from-claude).

Ask Gemini for the information you want to bring, check that it is correct, exclude sensitive details and follow the import instructions in Claude. Claude decides which imported details it retains as memory.

Use a conversation transfer when you are already working on something and want Claude to review or continue that particular discussion. A memory import alone does not provide the full sequence of prompts, corrections or replies from an active task.

## When should you choose Full or Brief?

Consider a long Gemini conversation about a website migration. The assistant initially suggested a structural change, you ruled it out because of URL preservation, and subsequent messages addressed redirects and content ownership.

If those earlier decisions determine what happens next, choose Full. If you only need to carry the current plan and recent questions to Claude, Brief may be sufficient.

Brief uses rules to retain useful components such as source prompts, recent answers, and certain structured content from older replies. It is shorter than the full transcript, so check whether something important has been lost.

For either mode, tell Claude precisely what you want it to do next.

## Gemini to Claude: other ways to carry your work

| Method | Best for | Limitation |
|---|---|---|
| Moraine transfer | Continuing an existing Gemini conversation | Review attachment and destination limits |
| Copy and paste | A short question or a few turns | You need to gather the relevant context |
| Export to Google Docs | A report or response you want to edit | May not include the whole discussion |
| Claude memory import | Personal preferences and background | Does not reproduce previous chat threads |
| Google Takeout | A backup of available account data | Requires you to extract the relevant conversation |

Google explains its [Gemini response export options](https://support.google.com/gemini/answer/14184041) and [data download process](https://support.google.com/gemini/answer/16920332). Use those when the goal is saving data, rather than handing off an active discussion.

## What if Gemini used Google Drive files?

Claude does not automatically receive access to the Google Drive material that Gemini was able to use. A conversation might contain a quotation or a reference to a document without the underlying document.

Review what Moraine is preparing to send. For important files, obtain a copy you are authorized to use and attach it in Claude separately if required. Anthropic lists its [supported document and image formats](https://support.claude.com/en/articles/8241126-upload-files-to-claude).

Do not upload protected work material to another service unless your organization permits it.

## Continue a project across assistants

### Research and study

Carry the sources you considered, the original research question and the claims you still need to check. Ask Claude to assess those claims against the cited evidence.

### Software development

Move a discussion containing an error, the environment details and the fixes you already tried. Supply relevant files if they were not included. This gives Claude more context than copying the last proposed patch.

### Drafting and planning

Bring the original brief and the revisions made during the Gemini discussion. Tell Claude whether to refine the existing answer or challenge its assumptions.

## Keep your Gemini work available

If you would rather save the conversation first, read our [Gemini conversation exporter](https://moraine.systems/export/gemini). If you are switching from ChatGPT instead, use the [ChatGPT to Claude transfer](https://moraine.systems/transfer/chatgpt-to-claude).

Once you are working in Claude, you can keep a copy of the resulting conversation with our [Claude conversation exporter](https://moraine.systems/export/claude-conversation).

## Decide what you send to Claude

The Moraine Chrome Web Store listing describes processing conversation content in your browser and requires you to approve the prepared transfer. You still need to review the actual draft before sending it.

After you submit the context, Claude handles the submitted material under its own terms and settings. Read our [privacy policy](https://moraine.systems/privacy) for information about Moraine itself.

## Continue your Gemini conversation in Claude

Open the conversation, select Claude, check the context and files, and send the next question when you are ready.

[Add Moraine to Chrome](https://chromewebstore.google.com/detail/moraine-move-chats-betwee/njgdecnofmpfjffdohmliinohdpkjoaj)

## Frequently asked questions

### How do I transfer a chat from Gemini to Claude?

Open the original Gemini conversation in Chrome with Moraine installed, choose Claude as the destination and review the prepared message. Add the next question and submit it yourself in Claude.

### Can Claude import my entire Gemini chat history?

Claude offers memory import, but does not natively import conversation history from other AI providers according to its help documentation. Moraine carries individual conversations as context for a new chat.

### Can I transfer Gemini memory to Claude?

Yes. Use Claude's built in memory import to bring over relevant preferences and background you have extracted from Gemini. Review and edit that information before importing it. Carry important individual chats separately.

### Do I need to make a Gemini conversation public?

No. The Moraine transfer workflow uses an open conversation in a supported assistant. There is no requirement to generate a publicly shared Gemini URL.

### Will Claude have access to my Gemini Google Drive files?

Not automatically. Claude receives the context and attachments included in the handoff. It does not inherit your Google account access from Gemini. Reattach the original document or connect an approved integration if the destination needs it.

### What if my Gemini conversation is too long?

Use Brief if the full conversation is too large or includes irrelevant material. If exact older answers matter, consider Full and break the task into smaller pieces where necessary. Review what was kept before sending.

### Can I save a Gemini conversation before opening Claude?

Yes. You can save a reusable conversation file using Moraine Thread. If you specifically need a readable document or an archive, use the methods described on our Gemini exporter page.

### Will moving the chat remove it from Gemini?

No. A conversation transfer provides its content to the destination without requiring the source conversation to be deleted.

### Is Moraine an official Gemini or Claude integration?

No. [Moraine](https://moraine.systems/) is an independent Chrome extension and is not affiliated with or endorsed by Google or Anthropic.

# Implementation checklist (not public copy)

## Internal link plan

Do not publish links to pages that are still private drafts. Deploy all five together, or temporarily suppress links until each target returns a successful public response. Existing internal destinations in the copy are the homepage, Help and privacy policy. No Month 2 guides or free tools are linked before publication.

| Source page | Related Phase 1 destinations |
|---|---|
| /transfer/chatgpt-to-claude | /export/chatgpt, /export/claude-conversation, /transfer/gemini-to-claude |
| /export/claude-conversation | /transfer/chatgpt-to-claude, /transfer/gemini-to-claude, /export/chatgpt, /export/gemini |
| /export/chatgpt | /transfer/chatgpt-to-claude, /export/claude-conversation, /export/gemini |
| /export/gemini | /transfer/gemini-to-claude, /export/chatgpt, /export/claude-conversation |
| /transfer/gemini-to-claude | /export/gemini, /transfer/chatgpt-to-claude, /export/claude-conversation |

Add ordinary crawlable contextual links from the homepage or relevant navigation to the two transfer pages and the three exporter pages. If the site already has a transfer or export hub, also include the new pages there after confirming the hub URL. The pages do not need identical anchor text, and every link should help the reader with a next step.

## External verification sources

The following sources were consulted on 28 December 2026. Links are already placed within the public copy where they support a claim.

| Source | URL | What it establishes |
|---|---|---|
| Moraine Chrome Web Store | https://chromewebstore.google.com/detail/moraine-move-chats-betwee/njgdecnofmpfjffdohmliinohdpkjoaj | Product listing, 25 supported sites, transfer and review, Full and Brief, Moraine Thread, privacy statements and pricing notes |
| OpenAI data export | https://help.openai.com/en/articles/7260999-exporting-your-chatgpt-history-and-data | Account history and data export |
| OpenAI sharing | https://help.openai.com/en/articles/7925741-sharing-conversations-and-scheduled-tasks-in-chatgpt | Shared conversation behavior |
| OpenAI memory | https://help.openai.com/en/articles/8590148-memory-in-chatgpt | Difference between memory and full history |
| Anthropic memory import | https://support.claude.com/en/articles/12123587-import-and-export-your-memory-from-claude | Native memory import |
| Anthropic memory import product page | https://claude.com/import-memory | Native memory migration |
| Anthropic getting started | https://support.claude.com/en/articles/8114491-get-started-with-claude | Native conversation history import is not available from other AI providers |
| Anthropic data export | https://support.claude.com/en/articles/9450526-export-your-claude-data | Account export, artifact links and original file limitations |
| Anthropic chat sharing | https://privacy.claude.com/en/articles/10593882-share-and-unshare-chats | Chat snapshots |
| Anthropic uploads | https://support.claude.com/en/articles/8241126-upload-files-to-claude | File formats and upload workflow |
| Google Gemini export | https://support.google.com/gemini/answer/14184041 | Response export to Docs and other supported services |
| Google Gemini data download | https://support.google.com/gemini/answer/16920332 | Gemini data and activity selection |
| Google Gemini sharing | https://support.google.com/gemini/answer/13743730 | Public links |
| Google Takeout | https://takeout.google.com/ | Google account data export |
| Chrome printing | https://support.google.com/chrome/answer/1069693 | Browser printing route for PDF workflow |

## Editorial and engineering handoff

1. Verify production routes, canonical paths, the public help and privacy URLs, and the store listing destination; use one consistent trailing slash convention.
2. Render one H1, the lead, H2 and H3 sections, tables, CTA anchors and FAQs in the initial server rendered HTML. Exclude editorial metadata and implementation notes from public body copy.
3. Use the metadata supplied for each page. Add a self referencing canonical, descriptive Open Graph metadata, and the new URLs to the sitemap. Create page specific social images and screenshots from actual UI.
4. Add accurate WebPage and BreadcrumbList markup if visible breadcrumbs exist. Use valid software markup only when factual details have been verified. If FAQPage markup is implemented, it must match the visible content. Do not promise FAQ rich result eligibility or AI citations.
5. Before publishing, run a real transfer for ChatGPT and Gemini into Claude, testing both available modes, a long transcript, tables, code, a picture and a PDF. Record observed behavior. Confirm a completed Moraine Thread export on each source assistant, including message order and the actual exported filename and content.
6. Check the installed release for the converter, direct file formats, attachment handling, current free allowances, and whether additional product plans have launched. Expand the copy with real evidence if direct PDF or Markdown export is available. If any verified workflow differs from the proposed steps, update that page before shipping.
7. Verify all links and CTAs. Use outgoing install click tracking on the site, without claiming a click equals an installation. Suggested event: chrome_store_click; include source page and CTA placement. Keep conversation content out of analytics events.
8. In Google Search Console, inspect the live URLs and submit indexing requests as appropriate. Review query to page data at two and four weeks for overlap. Distinguish impressions, clicks, store visits and completed installs.
9. Keep the exact source documentation links at the relevant factual claims. Do not add unverified reviews, invented test results, rankings or guarantees.
10. Match the original keyword spreadsheet before final release. The copy covers the recovered primary and secondary themes, not a fabricated list of all 101 keyword rows. Do not force every keyword variant into the text.

