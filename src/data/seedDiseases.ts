import { DiseaseRecord } from '../types/vet';
import { CATTLE_BUFFALO_CALF_DISEASES } from './diseasesCattleBuffalo';
import { SMALL_RUMINANT_DISEASES } from './diseasesSmallRuminants';
import { POULTRY_DISEASES } from './diseasesPoultry';
import { PETS_AND_EQUINE_DISEASES } from './diseasesPetsEquine';

export const SEED_DISEASES: DiseaseRecord[] = [
  ...CATTLE_BUFFALO_CALF_DISEASES,
  ...SMALL_RUMINANT_DISEASES,
  ...POULTRY_DISEASES,
  ...PETS_AND_EQUINE_DISEASES,
];
