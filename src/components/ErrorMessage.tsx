// src/components/ErrorMessage.tsx

interface ErrorMessageProps {
  message?: string;
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div
      style={{
        padding: 24,
        textAlign: "center",
        color: "red",
        fontWeight: 500,
      }}
    >
      <p>{message ?? "Something went wrong. Please try again."}</p>
    </div>
  );
}

