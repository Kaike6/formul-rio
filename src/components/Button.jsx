function Button({ children, onClick, type = "submit" }) {
  return <button type={type} onClick={onClick}>{children}</button>;
}
export default Button;