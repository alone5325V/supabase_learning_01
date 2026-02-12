const express = require('express')
const cors = require('cors')
const { createClient } = require('@supabase/supabase-js')

const app = express()
app.use(cors())
app.use(express.json())

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)

app.post('/highfive', async (req, res) => {
    const { name } = req.body

    const { data, error } = await supabase
        .from('high-fives')
        .insert([{ sender_name: name }])

    if(error){
        return res.status(500).json({ error: error.message })
    }

    res.json({ message: `High-five from ${name} saved to the cloud!`})
})

app.get('/count', async (req, res) => {
    const { count, error } = await supabase
        .from('high-fives')
        .select('*', { count: 'exact', head: true })

    res.json({ total: count || 0 })
})

app.listen(5000, () => console.log("Server running on localhost: 5000"))