import ClientComponent from "@/components/ClientComponent"
import Link from "next/link"

export const ServerComponent = () => {
  console.log('Server')
  // 基本はRSCインタラクティブ(ユーザーイベント等)な機能の箇所だけRCC
  // 大きなRSCの中に小さなRCCを配置する
  return (
    <div>
      サーバー
      <ClientComponent />
      <Link href="/about">About</Link>
    </div>
  )
}
export default ServerComponent;