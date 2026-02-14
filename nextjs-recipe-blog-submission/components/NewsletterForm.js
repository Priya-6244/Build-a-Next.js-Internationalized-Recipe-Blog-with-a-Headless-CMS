
import { useState } from 'react';

export default function NewsletterForm() {
  const [error,setError] = useState("");
  const [success,setSuccess] = useState(false);
  const [email,setEmail] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if(!email.includes("@")) {
      setError("Invalid email");
      return;
    }
    setError("");
    setSuccess(true);
  };

  if(success) return <div data-testid="newsletter-success">Subscribed!</div>;

  return (
    <form data-testid="newsletter-form" onSubmit={submit}>
      <input data-testid="newsletter-email" value={email} onChange={e=>setEmail(e.target.value)} />
      <button data-testid="newsletter-submit">Submit</button>
      {error && <div data-testid="newsletter-error">{error}</div>}
    </form>
  );
}
