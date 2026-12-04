import type { ComponentType } from 'react';
import type { ModelId } from '../../types/museum';
import { LearningModel, NetworkModel, RobotModel } from './models/digital';
import { CellsModel, DiagnosisModel, GenomeModel } from './models/health';
import { FarmModel, PurifierModel, TurbineModel } from './models/planet';
import { BrailleModel, EducationModel, EqualityModel, SolidarityModel } from './models/society';
import { ExoplanetsModel, StationModel, TelescopeModel } from './models/space';
import type { ModelProps } from './models/types';

export const exhibitModels: Record<ModelId, ComponentType<ModelProps>> = {
  diagnosis: DiagnosisModel,
  genome: GenomeModel,
  cells: CellsModel,
  robot: RobotModel,
  network: NetworkModel,
  learning: LearningModel,
  telescope: TelescopeModel,
  exoplanets: ExoplanetsModel,
  station: StationModel,
  turbine: TurbineModel,
  farm: FarmModel,
  purifier: PurifierModel,
  education: EducationModel,
  equality: EqualityModel,
  solidarity: SolidarityModel,
  braille: BrailleModel,
};
