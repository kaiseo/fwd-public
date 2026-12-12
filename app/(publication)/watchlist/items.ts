import {coverage} from "@/lib/editorial/coverage"
import {topics} from "@/lib/editorial/field-guide"
import {entries} from "../directory"

export const items=entries.flatMap(entry=>{
    const [type,label]=entry.section.split(" · ")
    if(type!=="Reports" && type!=="Field guide") return []
    const topic=topics.find(t=>t.title===label?.replace(/^AI & /,""))
    const symbols=coverage.find(report=>report.href===entry.href)?.symbols ?? []
    return topic || symbols.length ? [{...entry,topic:topic?.slug ?? "",symbols}] : []
  })
