export default function CommentList({
  comments
}) {
  return (
    <div className="mt-6">

      <h3 className="text-xl font-semibold mb-4">
        Comments
      </h3>

      {
        comments.length === 0 ? (
          <p className="text-gray-500">
            No comments yet
          </p>
        ) : (
          comments.map(comment => (
            <div
              key={comment.id}
              className="
                border-b
                py-4
              "
            >
              <div
                className="
                  text-sm
                  text-gray-500
                  mb-2
                "
              >
                @{comment.username}
              </div>

              <div>
                {comment.content}
              </div>
            </div>
          ))
        )
      }

    </div>
  );
}