import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('gastos.db');

export function initDatabase(){
    db.execAsync(`
        CREATE TABLE IF NOT EXISTS gastos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            categoria TEXT,
            valor_total REAL NOT NULL,
            num_parcelas INTEGER DEFAULT 1,
            data_criacao TEXT NOT NULL
            );
            
        CREATE TABLE IF NOT EXISTS parcelas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            gastos_id INTEGER NOT NULL,
            numero INTEGER NOT NULL,
            total INTEGER NOT NULL,
            valor REAL NOT NULL,
            data_vencimento TEXT NOT NULL,
            paga  INTEGER DEFALUT 0,
            FOREIGN KEY (gasto_id) REFERENCES gastos(id)
            );
        `);
}


export function getGastos(){
    return db.getAllSync('SELECT * FROM gastos ORDER BY data_criacao DESC');
}


export function insertGasto(gasto){
    const result = db.runSync(
        `INSERT INTO gastos (nome, categoria, valor_total, num_parcelas, data_criacao)
        VALUES (?, ?, ?, ?, ?)`,
        [gasto.nome, gasto.categoria, gasto.valorTotal, gasto.numParcelas, gasto.dataCriacao]
    );
}


export function deleteGasto(id) {
  db.runSync('DELETE FROM parcelas WHERE gasto_id = ?', [id]);
  db.runSync('DELETE FROM gastos WHERE id = ?', [id]);
}


export function insertParcela(parcela) {
  db.runSync(
    `INSERT INTO parcelas (gasto_id, numero, total, valor, data_vencimento, paga)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [parcela.gastoId, parcela.numero, parcela.total,
     parcela.valor, parcela.dataVencimento, 0]
  );
}


export function getParcelasPorMes(ano, mes) {
  const mesStr = String(mes).padStart(2, '0');
  const prefixo = `${ano}-${mesStr}`;
  return db.getAllSync(
    `SELECT p.*, g.nome, g.categoria
     FROM parcelas p
     JOIN gastos g ON g.id = p.gasto_id
     WHERE p.data_vencimento LIKE ?
     ORDER BY p.data_vencimento`,
    [`${prefixo}%`]
  );
}

export function toggleParcela(id, paga) {
  db.runSync('UPDATE parcelas SET paga = ? WHERE id = ?', [paga ? 1 : 0, id]);
}