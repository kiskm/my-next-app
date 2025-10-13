// paramsの型指定
type Params = {
    params: Promise<{
        id: string
    }>
}

export const generateMetadata = async ({params}: Params) => {
  const { id } = await params
  return {
    title: `ブログ記事ID: ${id}です`
  }
}

export const page = async ({params}: Params) => {
//   console.log(params)
  const { id } = await params
  return (
    <div>
        ブログID: { id }
    </div>
  )
}
export default page;