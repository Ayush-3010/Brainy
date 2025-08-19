
import { useState } from "react"
import { Button } from "../components/ui/Button"
import { Card } from "../components/ui/Card"
import { CreateContentModel } from "../components/ui/CreateContentModel"
import { PlusIcon } from "../Icons/PlusIcon"
import { ShareIcon } from "../Icons/ShareIcon"
import { Sidebar } from "../components/ui/Sidebar"
import { useContent } from "../hooks/useContent"
import { BACKEND_URL } from "../config"


function Dashboard() {

  const [modalOpen,setModalOpen] = useState(false);
  const {contents , refresh} = useContent();
  const [active,setActive] = useState(true);

  async function shareBrain(){
    const response = await fetch(`${BACKEND_URL}/api/v1/brain/share`,{
      method: "POST",
      headers: {
        "Content-type": "application/json",
        token: localStorage.getItem("token") || ""
      },
      body: JSON.stringify({
        "share": true
      })
    })
    const data = await response.json();
    const shareLink = `${BACKEND_URL}/api/v1/brain/${data.hash}`
    console.log(data);
    alert(shareLink);
  }

  return <>
      <Sidebar data={contents} onClick={()=>{setActive(false)}} />
    <div className="p-4 ml-72 min-h-screen bg-gray-100 border-2">
      <CreateContentModel refreshFunction={refresh} open={modalOpen} onClose={()=>{setModalOpen(!modalOpen)}}/>
      {/* <div onClick={()=>{}} className="flex relative top-10 ml-10 text-4xl font-bold cursor-pointer">
        All Notes
      </div> */}
      <Button variant="Notes" size="lg" text="All notes" onClick={()=>{setActive(true)}} />
      <div className="flex justify-end gap-4">
        <Button variant="secondary" size="md" text="Share Brain" onClick={shareBrain} startIcon={<ShareIcon size="sm"/>} />
        <Button variant="primary" size="md" text="Add Content" onClick={()=>{setModalOpen(!modalOpen)}} startIcon={<PlusIcon size="md"/>}/>
      </div>

      <div className="flex gap-4 mt-10 flex-wrap">
        {active ? contents.map(({type,title,link,_id}) => <Card 
          type={type} 
          title={title} 
          link = {link}
          id={_id}
          refreshFunction={refresh}
         />) : null}
      </div>

  </div>
  </>
}

export default Dashboard
