import { useState } from "react";
import { inputText } from "../textConstants";

interface UrlInputProps {
    onSubmit: (url: string) => any;
}

export const UrlInput = ({ onSubmit }: UrlInputProps) => {
    const [url, setUrl] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!url.trim()) return;

        setLoading(true);

        try {
            await onSubmit(url.trim());
            setUrl("");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mt-4 col-md-6 ">
            {inputText}

            <form onSubmit={handleSubmit}>
                <div className="input-group mt-3">
                    <input
                        type="url"
                        className="form-control"
                        placeholder="https://example.com"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="btn outline-secondary mt-4"
                    disabled={loading || !url.trim()}
                >
                    {loading ? "Sending..." : "Submit"}
                </button>
            </form>
        </div>
    );
}