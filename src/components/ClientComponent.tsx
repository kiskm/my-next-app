'use client'
// use clientをつけるとその配下のコンポーネントは自動的にRCCになる
import { useState } from "react"

export const ClientComponent = () => {
  const [ count, setCount ] = useState(0)
    console.log('Client')
  return (
    <div>
      クライアント
      <button onClick={ ()=> setCount(count + 1) }>Count: {count}</button>
    </div>
  )
}
export default ClientComponent;
