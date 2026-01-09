export default function TryCatchExample() {
  const handleClick = () => {
    try {
      throw new Error("Event handler error");
    } catch (error) {
      console.error("Caught manually:", error.message);
      alert(error.message);
    }
  };

  return <button onClick={handleClick}>Try-Catch Error</button>;
}