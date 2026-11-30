import {useParams} from 'react-router-dom';
import { PublicCatalogPage } from './PublicCatalogPage';

/** Share the exact legacy catalog UI; only its data source and order entry differ. */
export function CrmCatalogPage() {
  const {schoolId}=useParams();
  return <PublicCatalogPage crmSnapshot schoolId={schoolId}/>;
}
