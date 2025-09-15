const express = require('express')
const router = express.Router({mergeParams:true, strict: true, caseSensitive: true})


router.route("/")
    .get((req, res)=>{
        res.send({msg: 'Hi from backend'})
    })

 router.route('/')
    .get((req, res)=>{
        res.send('hello from server')
    })

router.all('/', (req, res, next)=> {
    res.send({msg: req.method})
    next()
})


module.exports = router