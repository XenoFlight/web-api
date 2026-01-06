const connection = require('../../../db');

let obj = {
    getAllProducts: (req, res) => {
        let sql = "SELECT * FROM t_products";
        connection.promise().query(sql)
            .then(([results]) => res.status(200).json(results))
            .catch(err => res.status(500).json({ error: "Database error", details: err }));
    },

    getById: (req, res) => {
        let pid = req.params.pid; 
        let sql = "SELECT * FROM t_products WHERE pid = ?";
        connection.promise().query(sql, [pid])
            .then(([results]) => {
                if (results.length === 0) return res.status(404).json({ msg: "Not Found" });
                return res.status(200).json(results[0]);
            })
            .catch(err => res.status(500).json(err));
    },

    updateById: (req, res) => {
        let pid = req.params.pid;
        let { name, price } = req.body;
        let sql = "UPDATE t_products SET name = ?, price = ? WHERE pid = ?";
        connection.promise().query(sql, [name, price, pid])
            .then(([results]) => res.status(200).json({ msg: "Updated successfully", affected: results.affectedRows }))
            .catch(err => res.status(500).json(err));
    },

    postNew: (req, res) => {  
    let { pname, price, pdesc, picname } = req.body; 
    let sql = "INSERT INTO t_products (pname, price, pdesc, picname) VALUES (?, ?, ?, ?)";
    connection.promise().query(sql, [pname, price, pdesc, picname])
        .then(([results]) => {
            return res.status(201).json({ 
                msg: "Created successfully", 
                pid: results.insertId 
            });
        })
        .catch(err => {
            console.error(err);
            return res.status(500).json(err);
        });
},

    deleteById: (req, res) => {
        let pid = req.params.pid;
        let sql = "DELETE FROM t_products WHERE pid = ?";
        connection.promise().query(sql, [pid])
            .then(() => res.status(200).json({ msg: "Deleted successfully" }))
            .catch(err => res.status(500).json(err));
    }
};

module.exports = obj;