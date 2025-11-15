import React from 'react'

export default function ContextMenu({
  menuPosition,
  setMenuPosition,
  setExpenses,
  setExpense,
  expenses,
  setEditingRowId,
  rowId,
}) {
  if (!menuPosition.left) return
  return (
    <div className="context-menu" style={{ ...menuPosition }}>
      <div
        onClick={() => {
          const expense = (expenses || []).find(
            (expense) => expense.id === rowId
          )
          if (expense) {
            const { title, category, amount } = expense
            setEditingRowId(rowId)
            setExpense({ title, category, amount })
            setMenuPosition({})
          }
        }}
      >
        Edit
      </div>
      <div
        onClick={() => {
          setExpenses((prevState) =>
            prevState.filter((expense) => expense.id !== rowId)
          )
          setMenuPosition({})
        }}
      >
        Delete
      </div>
    </div>
  )
}
