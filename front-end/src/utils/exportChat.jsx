function download(filename, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const safeName = (title) => {
    return (
        title
            .replace(/[^a-z0-9+]/gi, "-")
            .replace(/^-[-$]/g, "")
            .toLowerCase()
            .slice(0, 40) || "chat"
    )
};

export function exportAsMarkdown(title, messages) {
    const body = messages
        .filter((m) => m.content)
        .map((m) => `## ${m.role === "user" ? "You" : "Assistant"}\n\n${m.content}`)
        .join("\n\n---\n\n");

    download(`${safeName(title)}.md`, `# ${title}\n\n${body}\n`, "text/markdown");
}

export function exportAsJson(title, messages) {
    const data = {
        title,
        exported_at: new Date().toISOString(),
        messages: messages
            .filter((m) => m.content)
            .map(({ role, content }) => ({ role, content })),
    };
    download(
        `${safeName(title)}.json`,
        JSON.stringify(data, null, 2),
        "application/json",
    );
}
