

const Button= ({tittle,deleteFunction}) => {
  return (
    <button onClick={deleteFunction} className="bg-green-400">{tittle}</button>
  )
}

export default Button