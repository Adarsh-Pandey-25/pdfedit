import type { ToolSlug } from "@/lib/constants";
import { FILE_TOO_LARGE_MESSAGE, MAX_FILE_LABEL } from "@/lib/limits";

export type FaqItem = {
  q: string;
  a: string;
  /** Optional: renders `text` (which must appear in `a`) as a link on tool pages. */
  link?: { text: string; href: string };
};

/** Plain text, or text where each `links[].text` (which must appear in `text`) becomes a link. */
export type SeoRichText =
  | string
  | { text: string; links: { text: string; href: string }[] };

/** Optional extra section on a tool page, rendered between Features and the FAQ. */
export type ToolSeoSection = {
  /** Used for the section's id; keep it unique within the page. */
  id: string;
  heading: string;
  paragraphs?: SeoRichText[];
  items?: SeoRichText[];
  /** Rendered as H3 + paragraph pairs (for example, troubleshooting). */
  subsections?: { heading: string; text: SeoRichText }[];
};

export type ToolSeoContent = {
  slug: ToolSlug;
  /** Page <title> segment (layout appends | PdfEdit+). Keep ~45 chars. */
  title: string;
  description: string;
  keywords: string[];
  /** Keyword-rich H1 override (optional; defaults to tool title) */
  h1: string;
  intro: string;
  howToTitle: string;
  steps: string[];
  featuresTitle: string;
  features: string[];
  sections?: ToolSeoSection[];
  faqs: FaqItem[];
  related: ToolSlug[];
};

export const HOME_FAQS: FaqItem[] = [
  {
    q: "Are my files uploaded to a server?",
    a: "No. Every tool runs entirely in your browser using client-side JavaScript libraries such as pdf-lib and PDF.js. Your files never leave your device.",
  },
  {
    q: "Is PdfEdit+ really free?",
    a: "Yes. All tools are free to use with no signup, no watermarks on exports, and no usage caps beyond the per-file size limit.",
  },
  {
    q: "What file size is supported?",
    a: `Up to ${MAX_FILE_LABEL} per file. For best performance we recommend PDFs under 20 MB, especially on mobile.`,
  },
  {
    q: "Does it work offline?",
    a: "Not yet. Your files are processed on your device, but the site needs an internet connection to load each tool and its PDF engine when you use it.",
  },
  {
    q: "Which browsers are supported?",
    a: "Recent versions of Chrome, Edge, Firefox, and Safari.",
  },
  {
    q: "Can I use it on my phone?",
    a: "Yes. The interface is fully responsive. Complex multi-page edits are still smoother on a desktop.",
  },
];

export const TOOL_SEO: Record<ToolSlug, ToolSeoContent> = {
  edit: {
    slug: "edit",
    title: "Edit PDF Online Free",
    description:
      "Edit PDF files online for free. Add text, images, signatures, highlights, and annotations. No signup — files stay private in your browser.",
    keywords: ["edit pdf", "pdf editor", "add text to pdf", "annotate pdf", "sign pdf online"],
    h1: "Edit PDF Online Free",
    intro:
      "Edit PDF files directly in your browser with PdfEdit+’s free online PDF editor. Add text, images, signatures, highlights, shapes, and annotations without installing software. Your documents stay private — all editing happens locally on your device. Ideal for contracts, invoices, resumes, and everyday PDF documents.",
    howToTitle: "How to Edit a PDF Online",
    steps: [
      "Upload your PDF by dragging it onto the page or choosing a file.",
      "Use the toolbar to add text, highlights, signatures, shapes, or images.",
      "To change existing text, choose Edit Text, then double-click the text.",
      "Select Done, then choose Save as PDF or Searchable Text to download.",
    ],
    featuresTitle: "PDF Editor Features",
    features: [
      "Add and style new text with fonts and colors",
      "Highlight text and add notes to important sections",
      "Insert signatures, images, shapes, lines, and arrows",
      "Works entirely in your browser — no server upload",
      "Free to use with no export watermarks",
    ],
    faqs: [
      {
        q: "Can I edit existing PDF text?",
        a: "Yes. Where the PDF contains selectable text, you can edit it in the browser. Scanned pages may need annotation overlays instead.",
      },
      {
        q: "Is the PDF editor free?",
        a: "Yes. PdfEdit+’s online PDF editor is free with no signup and no watermarks on downloads.",
      },
      {
        q: "Do you upload my PDF?",
        a: "No. Editing runs locally in your browser so your file never leaves your device.",
      },
      {
        q: "Will the text stay selectable?",
        a: "Choose Searchable Text to keep the original text layer. Save as PDF saves each page as an image, so its text can't be selected or searched.",
      },
      {
        q: "Can I edit a Word document here?",
        a: "The editor opens PDF files only. To work on a Word document here, convert it with Word to PDF first, then open the PDF in the editor. The conversion keeps text, headings, and lists but not images, tables, or the original layout.",
        link: { text: "Word to PDF", href: "/word-to-pdf" },
      },
    ],
    related: ["sign", "watermark", "unlock"],
  },
  merge: {
    slug: "merge",
    title: "Merge PDF – Combine PDF Files Online for Free",
    description:
      "Merge PDF online for free. Combine two or more PDF files into one PDF in your browser, with no upload, no signup, and no set limit on the number of files.",
    keywords: [
      "merge pdf online",
      "pdf merge online",
      "merge pdf files",
      "pdf combiner",
      "merge pdf online free",
      "combine pdf files",
    ],
    h1: "Merge PDF Files Online Free",
    intro:
      "Merge PDF online with PdfEdit+, a free PDF combiner that joins two or more PDF files into one document. Add your files, drag them into the order you want, select Merge All, and download a single merged PDF. This online PDF merge tool runs in your browser, so your files aren’t uploaded to a server, and there is no signup.",
    howToTitle: "How to Merge Multiple PDF Files into One",
    steps: [
      `Select or drop two or more PDF files (up to ${MAX_FILE_LABEL} each). You can add more files later; new files go to the end of the list.`,
      "Drag the cards into the order you want. Card #1 becomes the start of the merged PDF.",
      "Optional: use the eye icon to check a file in a new tab, or the bin icon to remove it.",
      "Select Merge All, then Download merged PDF. The file is saved as merged.pdf.",
    ],
    featuresTitle: "Merge PDF Features",
    features: [
      `Merge multiple PDF files into one (up to ${MAX_FILE_LABEL} each)`,
      "No set limit on the number of files",
      "Numbered cards with a first-page preview of each file",
      "Drag-and-drop reordering before merge",
      "Preview or remove any file before merging",
      "Keeps text, web links, and each page's size and orientation",
      "Free, with no signup and no watermark",
    ],
    sections: [
      {
        id: "use-cases",
        heading: "When to Combine PDF Files",
        items: [
          "Job and college applications that ask for one upload: a cover letter, CV, and certificates in a single PDF.",
          "A month of invoices or receipts collected into one file for your accountant.",
          "Documents scanned in batches, where each batch was saved as a separate PDF.",
          "Reports whose chapters were exported separately by different people.",
        ],
      },
      {
        id: "privacy",
        heading: "Is This Online PDF Merge Tool Private?",
        paragraphs: [
          {
            text: "Yes. Your PDFs are read and combined in your browser, on your own device, and are not uploaded to a server. You need an internet connection to open the page and load its PDF tools. Read the privacy policy for details.",
            links: [{ text: "privacy policy", href: "/privacy" }],
          },
        ],
      },
      {
        id: "tips",
        heading: "Tips for Merging PDF Files",
        items: [
          "Check the numbers on the cards before you merge. When you select several files at once, your device decides the order they arrive in, and it isn’t always alphabetical.",
          "If you merge the same kind of document often, number your files first, for example 01-cover.pdf and 02-report.pdf.",
          "Rename merged.pdf to something descriptive before you share it.",
          {
            text: "Open the merged file in the PDF viewer and check the page count and the pages where one file ends and the next begins.",
            links: [{ text: "PDF viewer", href: "/viewer" }],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How do I merge two PDF files into one PDF?",
        a: "Add both PDFs, drag them into the order you want, and select Merge All. You get 2 PDFs in 1 PDF file: all the pages of the first card come first, followed by all the pages of the second. Merging doesn't put two pages side by side on one sheet; each page stays a separate page. To merge multiple PDFs to one file, add three or more and follow the same steps.",
      },
      {
        q: "How do I merge different PDF files into one PDF?",
        a: "Add the PDFs wherever they came from, such as scanned pages, exported reports, or downloaded statements, then put them in order and select Merge All. Files with different page sizes or orientations can be merged: each page keeps its own size and orientation, so pages aren't resized to match.",
      },
      {
        q: "How many PDFs can I merge for free?",
        a: `There is no set limit on the number of files, and merging is free, with no signup, no daily limit, and no watermark. Each PDF must be ${MAX_FILE_LABEL} or smaller. Many or very large files need more memory and can be slow, especially on phones.`,
      },
      {
        q: "Will page order be preserved?",
        a: "Yes. Files are merged in the order you arrange them in the list, and the pages inside each file keep their original order.",
      },
      {
        q: "Can I merge password-protected PDFs?",
        a: "Not reliably. Pages from a PDF that needs a password to open, or that has restrictions such as no copying, can come out blank in the merged file, even though the merge reports success. If you have permission, remove the protection first, for example with Unlock PDF if you know the password, then merge the unlocked copy. Unlocking doesn't work with every protected PDF, and Unlock PDF rebuilds pages as images, so their text can't be selected.",
        link: { text: "Unlock PDF", href: "/unlock" },
      },
      {
        q: "Can I merge Word documents?",
        a: "Not directly: Merge PDF combines PDF files only. Convert each document with Word to PDF first, then merge the PDFs. That conversion keeps text but not images, tables, or the original layout, so check each PDF before merging.",
        link: { text: "Word to PDF", href: "/word-to-pdf" },
      },
      {
        q: "Can I merge a PDF with JPG images?",
        a: "Not directly: Merge PDF accepts PDF files only. Turn the images into a PDF with Image to PDF first, then merge that PDF with your other files.",
        link: { text: "Image to PDF", href: "/image-to-pdf" },
      },
      {
        q: "Can I merge only some pages of a PDF?",
        a: "Merge PDF combines whole files. To use only some pages, first pull them out with Split PDF, then merge the pieces in the order you want.",
        link: { text: "Split PDF", href: "/split" },
      },
      {
        q: "Are bookmarks and fillable forms kept?",
        a: "No. Bookmarks and document properties such as the title are not carried over. Form fields can still show on the page, but the form that makes them fillable is not kept. Text, web links, and each page's size and orientation are kept.",
      },
      {
        q: "How do I make the merged PDF smaller?",
        a: "The merged PDF is roughly the size of the original files added together, sometimes slightly smaller. If it contains scanned pages, Compress PDF can make it smaller.",
        link: { text: "Compress PDF", href: "/compress" },
      },
      {
        q: "What does \"could not be merged\" mean?",
        a: "The message names the file that failed, followed by a technical reason. That file usually isn't a valid PDF or is damaged. Open it in a PDF viewer; if it opens, save or export it as a new PDF and try again. If any file fails, no merged PDF is created.",
      },
    ],
    related: ["split", "compress", "page-numbers"],
  },
  split: {
    slug: "split",
    title: "Split PDF Online Free – Extract & Separate Pages",
    description:
      "Split a PDF file online for free: extract selected pages into a new PDF, or separate every page into its own PDF. Runs in your browser, with no signup.",
    keywords: [
      "split pdf",
      "split pdf file",
      "extract pdf pages",
      "extract pages from pdf",
      "separate pdf pages",
      "pdf splitter",
      "divide pdf",
    ],
    h1: "Split PDF Online Free",
    intro:
      "Split PDF files online with PdfEdit+: use this free PDF splitter to extract the pages you need into a new PDF, or separate every page into its own file. Choose pages by typing a range such as 1-3, 5 or by clicking page thumbnails. It’s free, with no signup or watermark, and your PDF is processed in your browser, not uploaded to a server.",
    howToTitle: "How to Split a PDF or Extract Pages",
    steps: [
      `Select or drop the PDF you want to split (up to ${MAX_FILE_LABEL}). Every page starts selected.`,
      "Type the pages you want, such as 1-3, 5, or click thumbnails to select or deselect pages.",
      "Select Extract selected to save those pages as one PDF, or Split all pages (ZIP) to save every page as its own PDF.",
      "Download extracted-pages.pdf or split-pages.zip.",
    ],
    featuresTitle: "Split PDF Features",
    features: [
      "Extract any pages into one new PDF, using page ranges or page thumbnails",
      "Separate every page into its own PDF, downloaded as a ZIP",
      "Thumbnails of every page, so you can see what you’re selecting",
      "Pages keep their original size and orientation",
      `One PDF at a time, up to ${MAX_FILE_LABEL}`,
      "Runs in your browser, so your PDF isn’t uploaded",
      "Free, with no signup or watermark",
    ],
    faqs: [
      {
        q: "How do I extract pages from a PDF for free?",
        a: "Type the pages you want, such as 1-3, 5, 8-10, or click thumbnails to select or deselect them. All pages start selected. Then select Extract selected to save them as one PDF. It’s free, with no signup or watermark.",
      },
      {
        q: "How do I separate PDF pages into individual files?",
        a: "Select Split all pages (ZIP). Every page becomes its own PDF, named page-1.pdf, page-2.pdf, and so on, inside split-pages.zip.",
      },
      {
        q: "How do I split a PDF into multiple files with several pages each?",
        a: "Extract one part at a time. Type the first range, such as 1-5, select Extract selected, and download the file. Then type the next range, such as 6-10, and extract and download again. Split all pages (ZIP) always makes one file per page.",
      },
      {
        q: "Can I change the order of the extracted pages?",
        a: "No. Extracted pages keep their original order, so 5, 2 comes out as page 2 followed by page 5. To reorder, extract the parts separately, then combine them with Merge PDF in the order you want.",
        link: { text: "Merge PDF", href: "/merge" },
      },
      {
        q: "What is kept when I split a PDF?",
        a: "Text stays selectable, web links keep working, and each page keeps its size and orientation. Bookmarks and document properties such as the title are not carried over, and fillable form fields may stop working, so fill in a form before you split it.",
      },
      {
        q: "Can I split a password-protected PDF?",
        a: "If it needs a password to open, it won’t load and you’ll see “Invalid PDF file”. If it only restricts copying or editing, it opens normally, but the extracted pages may come out blank. To split either kind, first remove the protection with Unlock PDF, entering the password if the PDF needs one to open, then split the unlocked copy. Unlock PDF turns each page into an image, so the text in that copy can’t be selected.",
        link: { text: "Unlock PDF", href: "/unlock" },
      },
    ],
    related: ["merge", "rotate", "compress"],
  },
  compress: {
    slug: "compress",
    title: "Compress PDF Online Free – PDF Compressor",
    description:
      "Compress PDF online free and reduce PDF file size in your browser, with no upload. Choose Low, Medium, or High and check the new size before you download.",
    keywords: [
      "compress pdf",
      "compress pdf online",
      "reduce pdf size",
      "pdf compressor",
      "make pdf smaller",
      "optimize pdf",
      "compress pdf file",
      "decrease pdf size",
      "pdf file compressor",
      "how to reduce pdf file size",
    ],
    h1: "Compress PDF Online Free",
    intro:
      "Compress PDF files online with PdfEdit+, a free PDF file compressor that reduces PDF size for scanned and image-heavy PDFs, so they’re easier to email, upload, and share. Choose Low, Medium, or High compression, then compare the new file size with the original before you download. Compression runs in your browser, so your PDF isn’t uploaded to a server.",
    howToTitle: "How to Compress a PDF",
    steps: [
      `Drop a PDF into the upload area or choose one from your device (up to ${MAX_FILE_LABEL}).`,
      "Choose Low, Medium, or High compression.",
      "Select Compress PDF and check how much smaller the new file is.",
      "Download the compressed PDF, or keep your original if it didn’t get smaller.",
    ],
    featuresTitle: "Compress PDF Features",
    features: [
      "Three compression levels: Low, Medium, and High",
      "Shows how much smaller (or larger) the new file is before you download",
      "Works entirely in your browser",
      "Reduce PDF file size for scanned and image-heavy PDFs",
      `One PDF at a time, up to ${MAX_FILE_LABEL}`,
      "Each page keeps its original size and orientation",
      "Free with no account required",
    ],
    sections: [
      {
        id: "what-gets-smaller",
        heading: "Which PDFs Get Smaller?",
        paragraphs: ["How much smaller a PDF gets depends on what’s inside it."],
        items: [
          "Scanned documents, such as letters, forms, and certificates, usually shrink the most, because they’re already stored as large page images.",
          "PDFs with many photos or graphics, such as brochures and slide decks, often shrink well at Medium or High.",
          "Text-based PDFs exported from Word, Google Docs, or similar apps usually get larger, because each page becomes an image. The tool tells you when this happens, so you can keep your original.",
        ],
      },
      {
        id: "how-it-works",
        heading: "How This PDF Compressor Works",
        paragraphs: [
          "Each page is redrawn as a JPEG image and saved into a new PDF. Low uses about 108 dots per inch at 85% JPEG quality, Medium about 86 dpi at 70%, and High about 65 dpi at 50%. Lower resolution and quality make the file smaller but the pages softer. The page count stays the same, and each page keeps its original size and orientation.",
        ],
      },
    ],
    faqs: [
      {
        q: "How can I make a PDF smaller?",
        a: "Add your PDF, choose a compression level, and select Compress PDF. It works in your web browser, with nothing to install and no account. If the file is still too big, try High. If you still have the original document, many apps can save it as a smaller PDF while keeping the text selectable.",
      },
      {
        q: "How do I reduce PDF file size?",
        a: "Choose a compression level and select Compress PDF. Start with Medium. To decrease PDF size further, try High, but pages will look softer. Check the new size before you download: scanned and image-heavy PDFs usually shrink the most, while text-only PDFs may not get smaller.",
      },
      {
        q: "Can I compress a PDF to a specific size, such as 100 KB or 500 KB?",
        a: "No. There’s no target-size setting, so the tool can’t guarantee a size such as 100 KB, 500 KB, or under 5 MB. The result depends on how many pages the PDF has and what’s on them. Try Medium, then High, and check the size shown before you download. If High is still too large, use Split PDF to send only the pages that are needed.",
        link: { text: "Split PDF", href: "/split" },
      },
      {
        q: "Will compression reduce quality?",
        a: "Yes, to some degree. Every level re-renders each page as a JPEG image; stronger levels use lower resolution and image quality. Pick the lightest level when fidelity matters most.",
      },
      {
        q: "Will text stay selectable after compression?",
        a: "No. Because pages are converted to images, text, links, and form fields in the compressed copy are no longer selectable or searchable. Text-only PDFs may not get smaller, so keep your original file.",
      },
      {
        q: "Which compression level should I choose?",
        a: "Start with Medium. Low keeps pages sharper but saves less space. High makes the smallest files, but text and pictures look softer, so check the result before you share it.",
      },
      {
        q: "Why is my compressed PDF larger than the original?",
        a: "Compression turns every page into an image, so PDFs that are mostly text or already compressed can come out larger. The tool tells you when this happens; keep your original file in that case.",
      },
      {
        q: "Can I compress a large PDF file?",
        a: `Yes, up to ${MAX_FILE_LABEL} per file, one PDF at a time. Every page is processed on your device, so long PDFs take longer and need more memory, especially on phones.`,
      },
      {
        q: "Can I compress a password-protected PDF?",
        a: "Not if it needs a password to open: compression fails. If you know the password, remove it with Unlock PDF first, then compress the unlocked copy.",
        link: { text: "Unlock PDF", href: "/unlock" },
      },
    ],
    related: ["merge", "pdf-to-image", "protect"],
  },
  "pdf-to-image": {
    slug: "pdf-to-image",
    title: "PDF to JPG & PNG Converter Free",
    description:
      "Convert PDF pages to PNG or JPG images online for free. Private browser conversion, no signup required.",
    keywords: ["pdf to image", "pdf to png", "pdf to jpg", "convert pdf pages"],
    h1: "Convert PDF to Image Online",
    intro:
      "Turn PDF pages into high-quality images with PdfEdit+’s free PDF to image converter. Export pages as PNG or JPG for presentations, web use, or editing. Conversion happens in your browser — your PDF is never uploaded.",
    howToTitle: "How to Convert PDF to Images",
    steps: [
      "Upload your PDF file.",
      "Choose PNG or JPG (and JPG quality).",
      "Render pages to images in your browser.",
      "Download all pages as a ZIP file.",
    ],
    featuresTitle: "PDF to Image Features",
    features: [
      "Export pages as PNG or JPG",
      "Preview pages before download",
      "Local rendering with PDF.js",
      "No signup or watermarks",
    ],
    faqs: [
      {
        q: "What image formats are supported?",
        a: "PNG or JPG. For JPG you can set the quality.",
      },
    ],
    related: ["image-to-pdf", "compress", "viewer"],
  },
  "image-to-pdf": {
    slug: "image-to-pdf",
    title: "JPG to PDF – Convert Images to PDF Free",
    description:
      "Convert JPG, PNG, and WebP images to one PDF for free. Arrange the pages, choose A4, Letter, or a custom size, and download. Made in your browser, no signup.",
    keywords: ["image to pdf", "jpg to pdf", "png to pdf", "webp to pdf", "convert images to pdf"],
    h1: "Convert Images to PDF Online",
    intro:
      "Turn photos, scans, and screenshots into a single PDF. Add JPG, PNG, or WebP images, put them in the order you want, choose the page size, orientation, and margin, then download one PDF with one image per page. The PDF is built in your browser, so your images are not uploaded to a server and you don't need an account.",
    howToTitle: "How to Convert Images to PDF",
    steps: [
      "Drop your JPG, PNG, or WebP images into the upload area, or select the upload area to choose them from your device. You can add more images at any time; new ones are added to the end.",
      "Drag the thumbnails, or use the arrow buttons under each one, to put the images in order. The number on each thumbnail is its page number in the PDF, and the bin icon removes an image.",
      "Choose the page size (A4, Letter, or a custom size in millimetres), the orientation, and the margin.",
      "Select Convert to PDF, then select Download to save the file (named images.pdf).",
    ],
    featuresTitle: "Image to PDF Features",
    features: [
      `Accepts JPG, PNG, and WebP images up to ${MAX_FILE_LABEL} each`,
      "Combines several images into one PDF, one image per page",
      "Set the page order by dragging or with arrow buttons that work with touch and keyboard",
      "JPG phone photos are turned upright using the rotation saved by the camera",
      "A4, Letter, or custom page size, portrait or landscape, and an adjustable margin",
      "Each image is scaled to fit its page and centred, never cropped or stretched",
      "Created in your browser, with no upload and no signup",
    ],
    sections: [
      {
        id: "formats",
        heading: "Supported image formats",
        paragraphs: [
          "You can add .jpg, .jpeg, .png, and .webp files. JPG images are placed in the PDF without being re-compressed, and PNG images are stored without any loss of quality. WebP images are converted to PNG first. This keeps their quality, but the PDF can be noticeably larger than the original WebP files. Transparent areas in PNG images show the white page behind them.",
          "Other formats, including HEIC, GIF, BMP, TIFF, and SVG, are not accepted and show an \"Unsupported file type.\" message. If you add a mix of files, the supported images are still added. iPhone photos are often saved as HEIC, so export or share them as JPG first.",
          {
            text: "Converting a document rather than pictures? Use Word to PDF for .docx files or Text to PDF for plain text.",
            links: [
              { text: "Word to PDF", href: "/word-to-pdf" },
              { text: "Text to PDF", href: "/text-to-pdf" },
            ],
          },
        ],
      },
      {
        id: "layout",
        heading: "Page size, orientation, and margins",
        paragraphs: [
          "Every page in the PDF uses the same size and orientation. A4 is 210 × 297 mm and Letter is 8.5 × 11 inches. Custom lets you type a width and height in millimetres. Portrait always makes the longer side vertical and landscape makes it horizontal, including for custom sizes.",
          "The margin is the empty space kept around each image, 20 mm by default. Set it to 0 to make images as large as possible. Each image is then scaled up or down to fit inside the margins, kept in proportion, and centred on its page. A small page number such as \"2 / 5\" is printed at the bottom of every page, and a narrow strip is kept free for it.",
        ],
      },
      {
        id: "uses",
        heading: "What you can use it for",
        items: [
          "Combining photos of receipts, forms, or ID documents into one PDF to email or upload",
          "Turning screenshots into a PDF you can share or print",
          "Putting scanned pages saved as JPG or PNG into a single document",
          "Collecting phone photos of handwritten notes or a whiteboard into one file",
        ],
      },
      {
        id: "limitations",
        heading: "Limitations",
        items: [
          `Each image must be ${MAX_FILE_LABEL} or smaller.`,
          "All pages share one page size and orientation. You can't set them per image.",
          "The page number at the bottom of each page can't be turned off.",
          "Text in your images stays part of the picture. It is not selectable or searchable in the PDF.",
          "Images aren't shrunk or compressed, so a PDF made from large photos is a large file, and WebP images can grow when converted to PNG.",
          "JPG photos keep any camera metadata they contain, which can include the GPS location where the photo was taken. If you don't want to share it, remove it with your photo app before adding the photo.",
          "Many or very large images need more memory and can be slow, especially on phones.",
        ],
      },
      {
        id: "troubleshooting",
        heading: "Troubleshooting",
        subsections: [
          {
            heading: "\"Unsupported file type.\"",
            text: "Only JPG, PNG, and WebP images are accepted. Save or export the image in one of those formats, then add it again.",
          },
          {
            heading: `"${FILE_TOO_LARGE_MESSAGE}"`,
            text: "Resize the image or export it at a smaller size in your photo app, then add it again.",
          },
          {
            heading: "A photo appears sideways in the PDF",
            text: {
              text: "Phones often save photos sideways with a rotation setting that photo apps follow. For JPG photos, the PDF follows that setting too, so pages match the thumbnails. If a photo is still sideways, the image itself is stored that way, so the thumbnail will look sideways too. Rotate it in your photo app and save a copy before adding it, or fix the page afterwards with Rotate PDF.",
              links: [{ text: "Rotate PDF", href: "/rotate" }],
            },
          },
          {
            heading: "The pages are in the wrong order",
            text: "Drag the thumbnails, or use the arrow buttons under each one, before you select Convert to PDF. The PDF uses the order shown by the numbers on the thumbnails. If you change the order after converting, select Convert to PDF again to make a new file.",
          },
          {
            heading: "The thumbnail looks cropped",
            text: "Thumbnails are cropped to squares to fit the grid. The PDF page shows the whole image.",
          },
          {
            heading: "An image looks blurry",
            text: "Small images are enlarged to fill the page and can look soft. Use the largest version of the image you have, or increase the margin so it is shown smaller.",
          },
          {
            heading: "The PDF is too large to send",
            text: {
              text: "Use smaller images, or run the finished file through Compress PDF.",
              links: [{ text: "Compress PDF", href: "/compress" }],
            },
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can I combine multiple images into one PDF?",
        a: "Yes. Add several images and each one becomes a page in a single PDF, in the order shown by the numbers on the thumbnails.",
      },
      {
        q: "Are my images uploaded to a server?",
        a: "No. The PDF is created by JavaScript running in your browser, so your images stay on your device.",
      },
      {
        q: "Does converting reduce image quality?",
        a: "No. JPG images are placed in the PDF without being re-compressed, and PNG images are stored without loss. WebP images are converted to PNG, which keeps their quality but can make the PDF larger than the original WebP files.",
      },
      {
        q: "Can I convert HEIC photos from an iPhone?",
        a: "Not directly. HEIC files are not accepted, so export or share the photos as JPG first, then add them.",
      },
      {
        q: "Does it add anything to my pages?",
        a: "Yes. A small page number (for example, \"1 / 3\") is printed at the bottom of each page.",
      },
      {
        q: "Can I turn the PDF back into images?",
        a: "Yes. Use PDF to Image to save each page as a PNG or JPG file.",
      },
    ],
    related: ["pdf-to-image", "merge", "compress"],
  },
  "word-to-pdf": {
    slug: "word-to-pdf",
    title: "Free Word to PDF Converter: DOCX to PDF, No Upload",
    description:
      "Free Word to PDF converter online. Convert DOCX to PDF in your browser with no upload or signup: preview your text, pick a theme, and download an A4 PDF.",
    keywords: [
      "word to pdf converter",
      "docx to pdf converter",
      "convert docx to pdf",
      "convert word to pdf online",
      "word to pdf converter online",
      "word file to pdf",
    ],
    h1: "Word to PDF Converter",
    intro:
      "PdfEdit+ is a free online Word to PDF converter that turns a .docx file into a clean, text-based A4 PDF. You can convert Word to PDF online without installing anything: your document is read and converted in your browser, so it is not uploaded to a server, and there is no signup. Headings, paragraphs, bullet and numbered lists, and bold and italic text are carried over, then styled with the theme you choose. Images are left out, tables become plain text, and the original page layout, fonts, and colors are not kept, so this converter works best for text documents such as essays, letters, notes, and simple reports.",
    howToTitle: "How to Convert a Word File to PDF",
    steps: [
      `Choose a .docx file up to ${MAX_FILE_LABEL} by dragging it onto the upload box or selecting it from your device.`,
      "Check the preview to see the headings, paragraphs, and lists read from your document. Pictures can appear in the preview but are not added to the PDF.",
      "Choose a theme (Modern, Professional, Minimal, or Colorful), then select Convert to PDF.",
      "Download the PDF. It takes the name of your Word file, so report.docx becomes report.pdf.",
    ],
    featuresTitle: "Word to PDF Converter Features",
    features: [
      "A DOCX to PDF converter that runs in your browser, so your document is not uploaded (legacy .doc files are not accepted)",
      "Preview of your document's content before you convert",
      "Four themes: Modern, Professional, Minimal, and Colorful",
      "Keeps headings, paragraphs, bullet and numbered lists, and bold and italic text",
      "A4 pages with a \"Page 1 of 3\"-style footer on every page",
      "Handles accented letters and Greek text",
      "Free, with no signup and no watermark",
    ],
    sections: [
      {
        id: "use-cases",
        heading: "When to Use This Word to PDF Converter",
        items: [
          "Essays and assignments: send a PDF that looks the same on any device, instead of a .docx that depends on the reader's software.",
          "Letters, notes, and simple reports that are mostly headings, paragraphs, and lists.",
          "Simple CVs and cover letters. If your CV uses tables, columns, or a photo, check the preview first, because that layout is not kept.",
          "Documents you would rather not upload, such as a draft contract or an HR letter, because the file is read on your device.",
          "Converting on a laptop or computer that doesn't have MS Word installed.",
          {
            text: "Preparing a document to sign or combine: convert it here, then add your signature with Sign PDF or join it with other files using Merge PDF.",
            links: [
              { text: "Sign PDF", href: "/sign" },
              { text: "Merge PDF", href: "/merge" },
            ],
          },
        ],
      },
      {
        id: "privacy",
        heading: "Is This Online Word to PDF Converter Private?",
        paragraphs: [
          {
            text: "Yes. The page loads the converter into your browser, and your Word document is read and turned into a PDF on your own device. The file is not sent to a server. You still need an internet connection to open the page and load the converter and its fonts. Read the privacy policy for details.",
            links: [{ text: "privacy policy", href: "/privacy" }],
          },
        ],
      },
      {
        id: "tips",
        heading: "Tips for a Better DOCX to PDF Conversion",
        items: [
          "Format titles with Word's built-in Heading 1, Heading 2, and Heading 3 styles. Text that is only made larger or bold is converted as a normal paragraph.",
          "If your file is in the older .doc format, open it in Word, choose Save As, and save it as a Word Document (.docx) first.",
          "Check any table before you share the PDF: its text is kept but run together, without rows, columns, or borders.",
          "Links keep their text but are not clickable in the PDF.",
          "Emoji, and characters in scripts the PDF font does not include (such as Hindi and other Indian scripts), do not appear correctly in the PDF, even if they look right in the preview.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is this Word to PDF converter free, and is there a file size limit?",
        a: `Yes, it is free, with no signup, and no watermark is added to your PDF. Each .docx file can be up to ${MAX_FILE_LABEL}, and you convert one Word document at a time.`,
      },
      {
        q: "Is my Word document uploaded to a server?",
        a: "No. The converter runs in your browser, so your .docx file is read and converted on your device and is not sent to a server. You need an internet connection only to load the page, the converter, and its fonts.",
      },
      {
        q: "Does it support .doc files?",
        a: "No. The uploader accepts .docx files only, not legacy .doc files. In Word, choose Save As, pick Word Document (.docx), and upload the new file.",
      },
      {
        q: "Are images and tables included?",
        a: "No. Pictures may appear in the preview but are not included in the PDF. Tables are not kept as tables: their text is run together without rows, columns, or borders, so check any document that contains tables before you rely on the result.",
      },
      {
        q: "What formatting is kept?",
        a: "Headings (levels 4 to 6 are shown at the third heading level), paragraphs, bullet and numbered lists, and bold and italic text are kept. Nested list items are merged into their parent item. Underline, strikethrough, link formatting, colors, fonts, Word headers and footers, and page layout are not kept; the theme you choose sets the typography.",
      },
      {
        q: "What does the finished PDF look like?",
        a: "Pages are A4. The PDF starts with your file name as a title, followed by your content in the selected theme, and every page has a \"Page 1 of 3\"-style footer. The downloaded file takes the name of your Word document.",
      },
      {
        q: "Why don't my headings show as headings in the PDF?",
        a: "The converter recognizes headings that use Word's built-in Heading styles (Heading 1, Heading 2, and so on). Text that was only made larger or bold is treated as a normal paragraph. Apply a Heading style in Word, save, and convert again.",
      },
      {
        q: "How do I save a Word file as PDF and keep the exact layout?",
        a: "Export the PDF from the program that created the document. In Microsoft Word, choose File > Save As and pick PDF as the file type. In Google Docs, choose File > Download > PDF Document. Those exports keep the original layout. This converter is designed for text documents, where a clean and consistent look matters more than the original design.",
      },
      {
        q: "Why does it say \"Could not read DOCX file\"?",
        a: "The file could not be opened as a Word document. This happens when a .docx file is password-protected or damaged, or when it is really an older .doc file that was renamed. Remove the password in Word, or open the file and save it again as a Word Document (.docx), then try again.",
      },
      {
        q: "Can I convert a Word document written in Hindi or another Indian language?",
        a: "Not with this converter. The PDF uses a built-in font that covers English and other Latin-alphabet languages, Greek, and Cyrillic, but not Hindi, Tamil, Bengali, Telugu, Gujarati, Urdu, or other Indian scripts, so that text will not appear correctly in the PDF. Documents typed in legacy fonts such as Kruti Dev are also affected, because your fonts are not kept. The preview can look fine even when the PDF does not. For these documents, use File > Save As > PDF in Microsoft Word, which keeps your fonts.",
      },
    ],
    related: ["text-to-pdf", "image-to-pdf", "compress"],
  },
  "text-to-pdf": {
    slug: "text-to-pdf",
    title: "Text to PDF Online Free",
    description:
      "Create a styled PDF from plain text or Markdown online for free. Color themes, headings, lists, and accented and Greek characters — private in your browser.",
    keywords: ["text to pdf", "markdown to pdf", "create pdf", "plain text pdf"],
    h1: "Create a PDF from Text Online",
    intro:
      "Turn notes, Markdown, or plain text into a beautiful PDF. PdfEdit+ supports headings, lists, quotes, and accented and Greek characters, with four color themes. Generation runs in your browser with embedded fonts.",
    howToTitle: "How to Create a PDF from Text",
    steps: [
      "Enter a document title. It becomes the heading at the top of the PDF and the name of the downloaded file.",
      "Pick a theme: Modern, Professional, Minimal, or Colorful.",
      "Paste or type your text, using Markdown-style syntax for headings, lists, and quotes if you like.",
      "Select Create PDF, then download your document.",
    ],
    featuresTitle: "Text to PDF Features",
    features: [
      "Headings with #, ##, and ###, plus bullet and numbered lists",
      "Quotes, fenced code blocks, and --- dividers",
      "Bold, italic, and inline code formatting",
      "Accented and Greek characters (emoji aren't supported)",
      "Four themes: Modern, Professional, Minimal, and Colorful",
      "No signup required",
    ],
    faqs: [
      {
        q: "Which Markdown syntax works?",
        a: "Start a line with #, ##, or ### followed by a space for three heading levels. Start lines with -, *, •, or → for bullets, or with 1. or 1) for a numbered list. Begin a line with > for a quote, put code between two lines of three backticks (```), and use --- on its own line for a divider. Inside text, **bold**, *italic*, ***bold italic***, and `inline code` work. A short line written in ALL CAPS also becomes a heading, and lines without a blank line between them join into one paragraph.",
      },
      {
        q: "What isn't supported?",
        a: "Links and images are printed as plain text, exactly as you typed them. Tables aren't laid out: their rows run together into one paragraph. Deeper headings such as #### and lines starting with + are shown as ordinary text, and indented sub-items become regular items in the same list. Emoji aren't supported.",
      },
      {
        q: "What page size and styles do I get?",
        a: "Pages are A4. You can choose the Modern, Professional, Minimal, or Colorful theme, and bold, italic, and inline code text are supported.",
      },
    ],
    related: ["word-to-pdf", "edit", "extract-text"],
  },
  rotate: {
    slug: "rotate",
    title: "Rotate PDF Pages Online Free",
    description:
      "Rotate PDF pages online for free. Fix upside-down or sideways scans privately in your browser — no signup.",
    keywords: ["rotate pdf", "rotate pdf pages", "fix pdf orientation"],
    h1: "Rotate PDF Pages Online",
    intro:
      "Fix PDF orientation in seconds. Rotate individual pages or the whole document clockwise by 90° or 180°. PdfEdit+ applies rotations locally so scanned documents and exports stay private.",
    howToTitle: "How to Rotate a PDF",
    steps: [
      "Upload your PDF.",
      "Rotate any page by 90° or 180°, or rotate all pages at once.",
      "Apply the rotation in your browser.",
      "Download the corrected PDF.",
    ],
    featuresTitle: "Rotate PDF Features",
    features: [
      "Rotate by 90° increments",
      "Per-page or whole-document control",
      "Local private processing",
      "Free unlimited use within size limits",
    ],
    faqs: [
      {
        q: "Can I rotate only one page?",
        a: "Yes. Choose specific pages when you need mixed orientations.",
      },
    ],
    related: ["split", "merge", "compress"],
  },
  watermark: {
    slug: "watermark",
    title: "Add Watermark to PDF Free",
    description:
      "Add a text watermark to PDF online for free. Control font, opacity, angle, and position. Private browser processing.",
    keywords: ["pdf watermark", "add watermark to pdf", "stamp pdf", "confidential watermark"],
    h1: "Add a Watermark to PDF Online",
    intro:
      "Protect and brand documents with a text watermark such as CONFIDENTIAL or DRAFT. Adjust font, size, opacity, rotation, color, and placement, then apply it across your PDF. PdfEdit+ watermarks your files in the browser so drafts and confidential docs never leave your device.",
    howToTitle: "How to Watermark a PDF",
    steps: [
      "Upload your PDF.",
      "Enter your watermark text.",
      "Tune opacity, angle, color, and position.",
      "Apply and download the watermarked PDF.",
    ],
    featuresTitle: "Watermark Features",
    features: [
      "Text watermarks with font and size options, plus bold and italic where the font supports them",
      "Opacity, angle, and color controls",
      "Nine placement positions, including corners and center",
      "Private local processing",
    ],
    faqs: [
      {
        q: "Can I use a diagonal CONFIDENTIAL stamp?",
        a: "Yes. Set the angle (for example −45°) and opacity to create a classic confidential watermark.",
      },
    ],
    related: ["protect", "page-numbers", "sign"],
  },
  "page-numbers": {
    slug: "page-numbers",
    title: "Add Page Numbers to PDF Free",
    description:
      "Add page numbers to PDF online for free. Choose position, number format, starting number, size, and color. Private browser processing, no signup.",
    keywords: ["add page numbers to pdf", "pdf pagination", "number pdf pages"],
    h1: "Add Page Numbers to PDF Online",
    intro:
      "Number your PDF pages with flexible formats and positions. PdfEdit+ lets you place page numbers at common corners or centers and download an updated PDF — all processed locally in your browser.",
    howToTitle: "How to Add Page Numbers",
    steps: [
      "Upload your PDF.",
      "Choose number format and position.",
      "Apply page numbers in your browser.",
      "Download the numbered PDF.",
    ],
    featuresTitle: "Page Number Features",
    features: [
      "Multiple positions (top/bottom, left/center/right)",
      "Custom start number and formats",
      "Adjustable font size and color",
      "No signup required",
    ],
    faqs: [
      {
        q: "Can I start numbering from a custom value?",
        a: "Yes. Set the first number, for example to continue from another document. Every page is numbered, including the first.",
      },
    ],
    related: ["watermark", "rotate", "split"],
  },
  viewer: {
    slug: "viewer",
    title: "PDF Reader Online – Open and View PDF Files Free",
    description:
      "Open, read, and view PDF files online for free with this PDF reader. Navigate pages, zoom, browse thumbnails, and search text in your browser. No signup.",
    keywords: ["pdf reader online", "online pdf reader", "open pdf online", "pdf viewer online", "read pdf online", "view pdf online", "pdf reader online free", "pdf doc reader", "pdf thumbnail viewer"],
    h1: "PDF Reader Online",
    intro:
      "PdfEdit+ is a free online PDF reader. Open a PDF from your device and read it in your browser, with no software to install and no signup. Move between pages with Previous and Next or the page thumbnails, zoom in or out, and search the document for words and phrases when the PDF has a text layer. Your PDF is processed locally in your browser.",
    howToTitle: "How to Open and Read a PDF Online",
    steps: [
      `Select a PDF from your device or drag it into the drop area. You can open one PDF at a time, up to ${MAX_FILE_LABEL}.`,
      "Wait for the PDF to load in your browser.",
      "Use the Previous and Next arrows to move through pages, or select a page thumbnail.",
      "Use the zoom buttons, Fit Width, or Fit Page to adjust the view.",
      "Enter a word or phrase in the search field, then press Enter or select Search. The viewer jumps to the first matching page and lists every page with a match.",
    ],
    featuresTitle: "Online PDF Reader Features",
    features: [
      "Open and read PDF files online in your browser",
      "Navigate through all pages using Previous and Next controls",
      "PDF thumbnail viewer for the first 40 pages",
      "Zoom in and out from 40% to 300%",
      "Fit Width fills the viewing area, and Fit Page shows the whole page",
      "Search for words and phrases in PDFs that have a text layer; search jumps to the first match and lists matching pages",
      `One PDF at a time, up to ${MAX_FILE_LABEL}`,
      "Files processed locally in your browser",
    ],
    sections: [
      {
        id: "read-and-view",
        heading: "Read and View PDF Files Online for Free",
        paragraphs: [
          "Use this online PDF viewer when you need to open a PDF online and read it quickly. Choose a PDF from your device and view it one page at a time. Open PDF documents online in your browser without installing a separate reader or creating an account.",
          {
            text: "It's for reading, not changing, a document. To change a PDF, use Edit PDF. To get its text out, use Extract Text.",
            links: [
              { text: "Edit PDF", href: "/edit" },
              { text: "Extract Text", href: "/extract-text" },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need to install software?",
        a: "No. You can open and read a PDF using a modern web browser without installing a separate PDF reader.",
      },
      {
        q: "How do I open a PDF online?",
        a: "Select a PDF file from your device or drag it into the drop area. The viewer loads the document in your browser.",
      },
      {
        q: "Can I search for text in a PDF?",
        a: "Yes. Enter a word or phrase to find the pages containing it. The viewer jumps to the first match and lists every matching page, but it doesn't highlight the words. Search works with PDFs that have a text layer, so scanned pages without one can't be searched.",
      },
      {
        q: "Can I zoom in and out of a PDF?",
        a: "Yes. Use the zoom buttons to go from 40% to 300%, or choose Fit Width or Fit Page to adjust how the page appears.",
      },
      {
        q: "Can I view all pages in a PDF?",
        a: "Yes. You can navigate through all pages using the Previous and Next buttons. The thumbnail panel displays thumbnails for the first 40 pages.",
      },
      {
        q: "Can I select or copy text from a PDF?",
        a: "No. This viewer renders PDF pages on a canvas, so text can't be selected or copied here. To get the text, use the Extract Text tool.",
        link: { text: "Extract Text", href: "/extract-text" },
      },
      {
        q: "Can I open a password-protected PDF?",
        a: "Not if the PDF needs a password to open. The viewer has no password prompt, so it shows an error instead. If you know the password, you can try the Unlock PDF tool, subject to its supported encryption types. The unlocked copy is made of page images, so search won't work on it.",
        link: { text: "Unlock PDF", href: "/unlock" },
      },
      {
        q: "Can I click links inside a PDF?",
        a: "No. Links inside a PDF are not clickable in this viewer.",
      },
      {
        q: "Can I scroll continuously through the document?",
        a: "No. The viewer displays one page at a time. Use Previous and Next or the page thumbnails to navigate.",
      },
      {
        q: "Can I open a PDF from a web address, print it, or download it?",
        a: "No. The viewer currently opens PDF files selected from your device. It does not provide URL-based opening, printing, or downloading controls.",
      },
      {
        q: "What is the largest PDF I can open?",
        a: `Each PDF can be up to ${MAX_FILE_LABEL}, and you can open one at a time.`,
      },
      {
        q: "Is my PDF uploaded to a server?",
        a: "No. Your PDF is processed locally in your browser and isn't uploaded to our server. The viewer does load its PDF-reading library and other page resources from the internet.",
      },
      {
        q: "Is this online PDF reader free?",
        a: "Yes. You can open and read PDFs here for free, with no signup.",
      },
    ],
    related: ["edit", "sign", "extract-text"],
  },
  protect: {
    slug: "protect",
    title: "Password Protect PDF Free",
    description:
      "Add password protection to PDF online for free. Encrypt documents in your browser — no signup, files stay private.",
    keywords: ["protect pdf", "password protect pdf", "encrypt pdf", "lock pdf"],
    h1: "Password Protect a PDF Online",
    intro:
      "Lock sensitive PDFs with a password before you share them. PdfEdit+ encrypts files in your browser so credentials and document contents are not sent to our servers. Use it for contracts, HR files, and personal records.",
    howToTitle: "How to Protect a PDF",
    steps: [
      "Upload the PDF you want to lock.",
      "Set an open password, an owner password, or both, and choose whether printing, copying, and editing are allowed.",
      "Encrypt the file locally.",
      "Download the protected PDF.",
    ],
    featuresTitle: "PDF Protection Features",
    features: [
      "Password encryption",
      "Printing, copying, and editing permissions",
      "Local processing for privacy",
      "Free to use without an account",
    ],
    faqs: [
      {
        q: "Can I remove a password later?",
        a: "If you know the password, use the Unlock PDF tool to remove protection.",
      },
      {
        q: "Do the permissions always apply?",
        a: "Not everywhere. Standard PDF viewers respect them, but some software can ignore them. If you leave the owner password blank, a separate random owner password is created, so the open password can't remove the restrictions. If you enter the same password in both fields, anyone who knows it can remove them.",
      },
    ],
    related: ["unlock", "watermark", "sign"],
  },
  unlock: {
    slug: "unlock",
    title: "Unlock PDF – Remove PDF Password Free",
    description:
      "Remove PDF password protection online when you know the password. Unlock PDFs privately in your browser — free, no signup.",
    keywords: ["unlock pdf", "remove pdf password", "decrypt pdf", "open protected pdf"],
    h1: "Unlock a Password-Protected PDF",
    intro:
      "Remove a PDF password when you are authorized and know the credentials. PdfEdit+ unlocks the file locally in your browser so you can merge, annotate, or share it again without uploading sensitive documents.",
    howToTitle: "How to Unlock a PDF",
    steps: [
      "Upload the protected PDF.",
      "Enter the correct password.",
      "Unlock the file in your browser.",
      "Download the unprotected PDF.",
    ],
    featuresTitle: "Unlock PDF Features",
    features: [
      "Remove password when authorized",
      "Local decryption workflow",
      "No account required",
      "Pairs with Protect PDF for round-trips",
    ],
    faqs: [
      {
        q: "Can you crack unknown passwords?",
        a: "No. You must provide the correct password. We do not offer password cracking.",
      },
      {
        q: "Will the unlocked PDF keep selectable text?",
        a: "No. The unlocked copy is rebuilt from page images, so text is not selectable or editable. Keep your original if you need the text layer.",
      },
    ],
    related: ["protect", "edit", "merge"],
  },
  sign: {
    slug: "sign",
    title: "Sign PDF Online Free",
    description:
      "Add your signature to PDF online for free. Draw, type, or upload a signature. Private browser signing — no signup.",
    keywords: ["sign pdf", "esign pdf", "add signature to pdf", "electronic signature"],
    h1: "Sign PDF Online Free",
    intro:
      "Sign agreements and forms without printing. Draw, type, or upload a signature image and place it on your PDF. PdfEdit+ keeps signing local to your browser for a private, free e-sign workflow.",
    howToTitle: "How to Sign a PDF",
    steps: [
      "Upload the PDF that needs a signature.",
      "Create a signature by drawing, typing, or uploading an image, then select Use this signature.",
      "Place and resize the signature on the page.",
      "Select Apply & download.",
    ],
    featuresTitle: "Sign PDF Features",
    features: [
      "Draw, type, or upload signatures",
      "Position freely on any page",
      "Save recent signatures on your device",
      "No signup or watermarked exports",
    ],
    faqs: [
      {
        q: "Is an electronic signature legally binding?",
        a: "Requirements vary by jurisdiction and document type. PdfEdit+ provides the signing tools; consult local rules for legal validity.",
      },
    ],
    related: ["edit", "protect", "word-to-pdf"],
  },
  "extract-text": {
    slug: "extract-text",
    title: "PDF to Text (TXT) – Extract Text from PDF Free",
    description:
      "Convert PDF to text online for free. Extract text from every page, edit it, then copy it or download a TXT file. Runs in your browser, no signup.",
    keywords: ["pdf to text", "extract text from pdf", "pdf to txt", "convert pdf to text", "copy text from pdf", "pdf text extractor"],
    h1: "Extract Text from PDF Online",
    intro:
      "Convert a PDF to text in your browser. PdfEdit+ reads the text stored on every page, shows it in an editable box, and lets you copy it, download it as a TXT file, or save it as a new formatted PDF. It works with PDFs that contain real text, not scanned images. Your PDF is processed locally in your browser and isn't uploaded during extraction.",
    howToTitle: "How to Extract Text from a PDF",
    steps: [
      `Drop a PDF into the upload area, or select the upload area to choose one from your device. You can extract one PDF at a time, up to ${MAX_FILE_LABEL}.`,
      "The text on every page is extracted in your browser. Pages are separated by a blank line.",
      "Check the text in the box and edit it if you need to.",
      "Select Copy or Download .txt, or choose a theme and select Download PDF to save a formatted copy.",
    ],
    featuresTitle: "PDF to Text Features",
    features: [
      "Extracts the text stored on every page of a PDF",
      "Edit the extracted text before you use it",
      "Copy to the clipboard or download a UTF-8 .txt file",
      "Save the text as a new formatted PDF in four themes",
      `One PDF at a time, up to ${MAX_FILE_LABEL}`,
      "Processed locally in your browser; your PDF isn't uploaded",
    ],
    sections: [
      {
        id: "what-you-get",
        heading: "What you get",
        paragraphs: [
          "The tool copies the text stored in the PDF, page by page. Text from the same page is joined into one block, and pages are separated by a blank line.",
          "Line breaks, columns, and tables aren't kept, and images aren't included. The text follows the order in which it is stored in the PDF. In some multi-column layouts, that order may differ from the reading order.",
          {
            text: "Need a formatted document instead? Download PDF lays the text out on new pages in one of four themes (Modern, Professional, Minimal, or Colorful), using the same layout engine as Text to PDF.",
            links: [{ text: "Text to PDF", href: "/text-to-pdf" }],
          },
        ],
      },
      {
        id: "limitations",
        heading: "Limitations",
        items: [
          "There's no OCR. Scanned pages that are only images have no text to extract.",
          "PDFs that need a password to open can't be read, because the tool has no password prompt.",
          "The formatted PDF supports Latin, Greek, and Cyrillic letters. Other characters, such as Chinese, Arabic, or Hindi, appear as \"?\" in it. Copy and the TXT file keep every character.",
        ],
      },
      {
        id: "troubleshooting",
        heading: "Troubleshooting",
        subsections: [
          {
            heading: "\"Could not extract text\"",
            text: "The PDF may need a password to open, or it may be damaged. Check that it opens in another PDF app without a password.",
          },
          {
            heading: "The text box is empty",
            text: {
              text: "The PDF has no text layer, which is usual for scanned documents and photos of pages. This tool can't read text from images. You can confirm it in the PDF viewer: its search finds nothing on pages without a text layer.",
              links: [{ text: "PDF viewer", href: "/viewer" }],
            },
          },
          {
            heading: "Words run together or are in the wrong order",
            text: "Line breaks aren't kept, and the text follows the order stored in the PDF, which may differ from the reading order. Edit the text in the box before you copy or download it.",
          },
          {
            heading: "\"Clipboard access denied\"",
            text: "Your browser blocked copying. Select the text in the box and copy it yourself, or use Download .txt.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can I convert a PDF to a TXT file?",
        a: "Yes. After the text is extracted, select Download .txt to save it as a plain text file (UTF-8).",
      },
      {
        q: "Does it work on scanned PDFs?",
        a: "No. The tool reads the text stored in the PDF and doesn't do OCR, so pages that are only images return no text.",
      },
      {
        q: "Is the layout kept?",
        a: "No. Text from each page is joined into one block, and pages are separated by a blank line, so line breaks, columns, and tables aren't preserved.",
      },
      {
        q: "Can I edit the text before copying or downloading it?",
        a: "Yes. The extracted text appears in an editable box, and Copy, Download .txt, and Download PDF all use your edited version.",
      },
      {
        q: "Can I extract text from a password-protected PDF?",
        a: "Not if the PDF needs a password to open. The tool has no password prompt, so it shows \"Could not extract text\" instead.",
      },
      {
        q: "Which languages are supported?",
        a: "Copy and Download .txt keep every character in the PDF's text. Download PDF supports Latin, Greek, and Cyrillic letters; other characters, such as Chinese, Arabic, or Hindi, appear as \"?\" in the formatted PDF.",
      },
      {
        q: "Is my PDF uploaded to a server?",
        a: "No. Text extraction runs locally in your browser, so your PDF isn't uploaded during extraction. The page still loads code from the internet, such as the library it uses to read PDFs.",
      },
    ],
    related: ["edit", "text-to-pdf", "viewer"],
  },
};

export function getToolSeo(slug: ToolSlug): ToolSeoContent {
  return TOOL_SEO[slug];
}
