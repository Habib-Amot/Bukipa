import ContentNavBar from '@components/ui/Bar/NavBar/ContentNavBar';
import NewTransactionEntry from '@components/ui/Transaction/NewTransactionEntry';
import NewTransactionUpload from '@components/ui/Transaction/NewTransactionUpload';
import "/src/NewTransaction.css";
import { LucideCheck } from 'lucide-react';
import { useState } from "react"


export default function NewTransactionsPage() {
  let [ manualEntry, setManualEntry ] = useState(true)

  return (
    <div>
      <ContentNavBar barName="New Transaction" showSearch={false}/>
      <div className="tx-selector flex gap-4">
        <div className="manual flex items-center justify-center gap-2" onClick={()=>setManualEntry(true)}>
          <div className={`flex justify-center items-center ${manualEntry ? "bg-gray-800 border-0" : "bg-none border border-gray-800"} rounded-sm`}>
            <LucideCheck size={20} color='white'/>
          </div>
          Manual Entry
        </div>
        <div className="doc flex items-center justify-center gap-2" onClick={()=>setManualEntry(false)}>
          <div className={`flex justify-center items-center border ${manualEntry ? "bg-none border border-gray-800": "bg-gray-800 border-0"} rounded-sm`}>
            <LucideCheck size={20} color='white'/>
          </div>
          Upload Transaction Statement
        </div>
      </div>
      <div className="nt-page">
        <header className="nt-header">
          <h1>New Entry</h1>
          <p>Record money coming in or going out of an account.</p>
        </header>
        {manualEntry ? <NewTransactionEntry /> : <NewTransactionUpload/> }
      </div>
    </div>
  );
}
