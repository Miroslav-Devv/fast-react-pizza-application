import { Link, useNavigate } from "react-router-dom";

function LinkButton({ children, to, customClassName }) {
  const navigate = useNavigate();
  const className =
    customClassName ??
    "text-sm text-blue-500 hover:text-blue-600 hover:underline";

  if (to === -1) {
    return (
      <button type="button" className={className} onClick={() => navigate(-1)}>
        {children}
      </button>
    );
  }

  return (
    <Link className={className} to={to}>
      {children}
    </Link>
  );
}

export default LinkButton;
