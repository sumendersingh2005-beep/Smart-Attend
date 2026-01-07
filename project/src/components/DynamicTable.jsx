import React from 'react';
import './dynamicTable.css';
import dayjs from 'dayjs'; 

const DynamicTable = ({ columns = [], cdata = [] }) => {
  return (
    <div className="table-container">
      <table className="responsive-table">
        <thead>
          <tr>
            {columns.map((col, idx) => (
              <th key={idx}>{col.label}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {cdata.length > 0 ? (
            cdata.map((row, index) => (
              <tr key={index}>
                {columns.map((col, idx) => (
                  <td key={idx}>
                    {/* ✅ 1. Custom render support */}
                    {col.render
                      ? col.render(row, index)

                      /* ✅ 2. Existing date logic stays */
                      : col.key === 'date' && row[col.key]
                      ? dayjs(row[col.key]).format('DD-MM-YY')

                      /* ✅ 3. Default behaviour */
                      : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="no-data">
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DynamicTable;
