import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext'

const emptyForm = { name: '', rent: '', area: '', layout: '' }

export default function PropertiesPage() {
  const { user } = useAuth()
  const [properties, setProperties] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const loadProperties = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('properties')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) setErrorMessage('物件の取得に失敗しました。' + error.message)
    else setProperties(data)
    setLoading(false)
  }

  useEffect(() => {
    loadProperties()
  }, [])

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)
    setErrorMessage('')

    const values = { ...form, rent: Number(form.rent) }
    const query = editingId
      ? supabase.from('properties').update(values).eq('id', editingId)
      : supabase.from('properties').insert({ ...values, user_id: user.id })
    const { error } = await query

    if (error) setErrorMessage('物件の保存に失敗しました。' + error.message)
    else {
      resetForm()
      await loadProperties()
    }
    setSaving(false)
  }

  const handleEdit = (property) => {
    setEditingId(property.id)
    setForm({
      name: property.name,
      rent: String(property.rent),
      area: property.area,
      layout: property.layout,
    })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('この物件を削除しますか？')) return
    const { error } = await supabase.from('properties').delete().eq('id', id)
    if (error) setErrorMessage('物件の削除に失敗しました。' + error.message)
    else setProperties(properties.filter((property) => property.id !== id))
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  return (
    <div className="properties-page">
      <header className="properties-header">
        <div>
          <h1>物件管理</h1>
          <span className="user-email">{user.email}</span>
        </div>
        <button type="button" className="btn-logout" onClick={handleLogout}>ログアウト</button>
      </header>

      <main className="properties-content">
        <section className="property-form">
          <h2>{editingId ? '物件を編集' : '物件を登録'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <input name="name" value={form.name} onChange={handleChange} placeholder="物件名" required />
              <input name="rent" type="number" min="0" value={form.rent} onChange={handleChange} placeholder="家賃（円）" required />
              <input name="area" value={form.area} onChange={handleChange} placeholder="エリア" required />
              <input name="layout" value={form.layout} onChange={handleChange} placeholder="間取り" required />
              <button type="submit" className="btn-primary" disabled={saving}>{saving ? '保存中...' : editingId ? '更新' : '登録'}</button>
              {editingId && <button type="button" className="btn-secondary" onClick={resetForm}>キャンセル</button>}
            </div>
          </form>
        </section>

        {errorMessage && <div className="error-message">{errorMessage}</div>}
        {loading ? <p>読み込み中...</p> : properties.length === 0 ? <p>登録されている物件はありません。</p> : (
          <div className="properties-grid">
            {properties.map((property) => (
              <article className="property-card" key={property.id}>
                <h2>{property.name}</h2>
                <p className="property-rent">{property.rent.toLocaleString()}円</p>
                <p className="property-area">エリア：{property.area}</p>
                <p className="property-layout">間取り：{property.layout}</p>
                <div className="property-card-actions">
                  <button type="button" className="btn-secondary" onClick={() => handleEdit(property)}>編集</button>
                  <button type="button" className="btn-danger" onClick={() => handleDelete(property.id)}>削除</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
