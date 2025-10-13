'use client'
import { submitContactForm } from "@/lib/actions/contact"
import { ContactSchema } from "@/validations/contact"
import React, { useActionState, useState } from "react"
import { z } from "zod"

export const ContactForm = () => {
    // 送信押下時のバリデーション(サーバーサイド)
    const [state, formAction] = useActionState(submitContactForm, {
        success: false,
        errors: {}
    })

    // フォームのフォーカスアウト時のバリデーション(クライアントサイド)
    const [clientErrors, setClientErrors] = useState({name: '', email: ''})

    // フォーカスアウト時の動作
    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        // e.targetオブジェクトからnameとvalueプロパティを取り出して同名の変数に代入する
        const { name, value } = e.target

        try{
            if(name === 'name'){
                ContactSchema.pick({ name: true }).parse({name: value})
            } else if (name ==='email') {
                ContactSchema.pick({ email: true }).parse({email: value})
            }

            // エラーがなければ中身をクリアする
            setClientErrors(prev=>({
                // 以前の状態を取得して空にする
                ...prev,
                [name]: ''
            }))
        } catch(error){
            if(error instanceof z.ZodError){
                // 最初のエラーを表示する
                const errorMessage = error.errors[0]?.message || ''
                setClientErrors( prev => ({
                    ...prev,
                    [name]: errorMessage
                }))
            }
        }
    }

    return (
    <div>
        <form action={formAction}>
            <div className="py-24 text-gray-600">
                <div className="mx-auto flex flex-col bg-white shadow-md p-8 md:w-1/2">
                    <h2 className="tex-lg mb-2">お問い合わせ</h2>
                    <div className="mb-4">
                        <label htmlFor="name" className="text-sm">名前</label>
                        <input type="text" id="name" name="name"
                        onBlur={handleBlur}
                        className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none py-1 px-3 leading-8" />
                        <div className="min-h-6">
                        { state.errors.name && (
                            <p className="text-red-500 text-sm mt-1">{state.errors.name.join(',')}</p>
                        )}
                        { clientErrors.name && (
                            <p className="text-red-500 text-sm mt-1">{clientErrors.name}</p>
                        )}
                        </div>
                    </div>
                    <div className="mb-4">
                        <label htmlFor="email" className="text-sm">メールアドレス</label>
                        <input type="text" id="email" name="email"
                        onBlur={handleBlur}
                        className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none py-1 px-3 leading-8" />
                        <div className="min-h-6">
                        { state.errors.email && (
                            <p className="text-red-500 text-sm mt-1">{state.errors.email.join(',')}</p>
                        )}
                        { clientErrors.email && (
                            <p className="text-red-500 text-sm mt-1">{clientErrors.email}</p>
                        )}
                        </div>
                    </div>
                    <button className="text-white bg-indigo-500 py-2 px-6 hover:bg-indigo-600 rounded text-lg">送信</button>
                </div>
            </div>
        </form>
    </div>
    )
}
export default ContactForm;