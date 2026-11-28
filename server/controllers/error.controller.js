// Turns Mongoose/MongoDB errors into a short message the frontend can show.
function getErrorMessage(err) {
  if (!err) return "Something went wrong";
  // Duplicate key, e.g. signing up with an email that already exists.
  if (err.code === 11000 || err.code === 11001) {
    const field = Object.keys(err.keyValue || {})[0] || "Value";
    return `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`;
  }
  // Validation errors: return the first field's message.
  if (err.errors) {
    const first = Object.values(err.errors)[0];
    if (first && first.message) return first.message;
  }
  return err.message || "Something went wrong";
}

function handleError(req, res) {
  res.status(500).json({ error: "Something went wrong" });
}

export default { handleError, getErrorMessage };
