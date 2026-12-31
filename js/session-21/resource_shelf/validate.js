export function validateForm(data) {

    let title = data.title.trim();

    if (title.length === 0) {
        return "Title is required";
    }

    if (title.length < 3 || title.length > 60) {
        return "Title must be between 3 and 60 characters";
    }

    if (!data.subject || data.subject.trim() === "") {
        return "Please select a subject";
    }

    try {

        let url = new URL(data.url.trim());

        if (url.protocol !== "http:" && url.protocol !== "https:") {
            return "Only http or https links are allowed";
        }

    } catch (error) {

        return "Enter a valid URL";

    }

    let duplicate = data.resources.some(resource =>
        resource.id !== data.id &&
        resource.title.trim().toLowerCase() === title.toLowerCase() &&
        resource.subject.trim().toLowerCase() ===
        data.subject.trim().toLowerCase()
    );

    if (duplicate) {
        return "Already on your shelf";
    }

    return "";

}