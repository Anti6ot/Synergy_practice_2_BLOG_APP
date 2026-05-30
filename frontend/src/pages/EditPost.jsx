import { useState } from "react";

import { useParams } from
"react-router-dom";

import api from "../api/api";

export default function EditPost() {

    const { id } = useParams();

    const [title, setTitle] =
        useState('');

    const [content, setContent] =
        useState('');

    const [visibility,
        setVisibility] =
        useState('public');

    const updatePost =
    async () => {

        try {

            await api.put(
                `/posts/${id}`,
                {
                    title,
                    content,
                    visibility
                }
            );

            alert('Updated');

        } catch (error) {

            console.error(error);
        }
    };

    return (
        <div>

            <h1>Edit Post</h1>

            <input
                placeholder="title"
                onChange={(e) =>
                    setTitle(e.target.value)
                }
            />

            <textarea
                placeholder="content"
                onChange={(e) =>
                    setContent(e.target.value)
                }
            />

            <select
                onChange={(e) =>
                    setVisibility(
                        e.target.value
                    )
                }
            >
                <option value="public">
                    public
                </option>

                <option value="private">
                    private
                </option>

                <option value="request">
                    request
                </option>
            </select>

            <button
                onClick={updatePost}
            >
                Update
            </button>

        </div>
    );
}