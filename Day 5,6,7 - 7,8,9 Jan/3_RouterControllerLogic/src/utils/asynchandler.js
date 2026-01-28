//const asynchandler = () => {};
//const asynchandler = (fn) => () =>{};
//const asynchandler = (fn) => asyn () =>{};

//This code is actually using higher order function and try catch block. We can also use promises
// const asynchandler = (fn) => async (req,res, next) => {
//     try {

//         await fn(req,res,next)
        
//     } catch (error) {
//         res.status(error.status || 500).json({
//             success : false,
//             message : error.message || "Internal Server Error"
//         })
//     }
// }


// Promises wrapper that forwards errors to next()
const asynchandler = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next)
    }
}

export { asynchandler }
