export type User = {
  id: number
  name: string
  email: string
  role: string
}

export const users: User[] = [
  { id: 1, name: '田中 太郎', email: 'taro@example.com', role: '管理者' },
  { id: 2, name: '佐藤 花子', email: 'hanako@example.com', role: '編集者' },
  { id: 3, name: '鈴木 次郎', email: 'jiro@example.com', role: '閲覧者' },
  { id: 4, name: '高橋 美咲', email: 'misaki@example.com', role: '編集者' },
]
