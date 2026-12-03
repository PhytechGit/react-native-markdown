const words = (list: string): readonly string[] => list.trim().split(/\s+/);

export const JS_KEYWORDS = words(`
  break case catch class const continue debugger default delete do else export extends finally for
  from function if import in instanceof let new of return super switch this throw try typeof var void
  while with yield async await static get set as
`);

export const TS_KEYWORDS = words(`
  ${JS_KEYWORDS.join(' ')} implements interface package private protected public enum type namespace
  declare readonly abstract keyof infer is satisfies override module
`);

export const TS_TYPES = words('string number boolean any unknown never object symbol bigint');

export const JS_CONSTANTS = words('true false null undefined NaN Infinity');

export const JAVA_KEYWORDS = words(`
  abstract assert break case catch class const continue default do else enum extends final finally
  for goto if implements import instanceof interface native new package private protected public
  return static strictfp super switch synchronized this throw throws transient try volatile while var
  record sealed permits yield
`);

export const JAVA_TYPES = words('boolean byte char double float int long short void String Object');

export const KOTLIN_KEYWORDS = words(`
  as break class continue do else for fun if in interface is object package return super this throw
  try typealias typeof val var when while by catch constructor finally get import init set where
  abstract annotation companion const crossinline data enum external final infix inline inner
  internal lateinit noinline open operator out override private protected public reified sealed
  suspend tailrec vararg
`);

export const SWIFT_KEYWORDS = words(`
  associatedtype class deinit enum extension fileprivate func import init inout internal let open
  operator private protocol public rethrows static struct subscript typealias var break case continue
  default defer do else fallthrough for guard if in repeat return switch where while as catch is
  super self Self throw throws try async await some any
`);

export const GO_KEYWORDS = words(`
  break case chan const continue default defer else fallthrough for func go goto if import interface
  map package range return select struct switch type var
`);

export const GO_TYPES = words(`
  bool byte complex64 complex128 error float32 float64 int int8 int16 int32 int64 rune string uint
  uint8 uint16 uint32 uint64 uintptr any
`);

export const RUST_KEYWORDS = words(`
  as async await break const continue crate dyn else enum extern fn for if impl in let loop match mod
  move mut pub ref return self Self static struct super trait type unsafe use where while
`);

export const RUST_TYPES = words(`
  i8 i16 i32 i64 i128 isize u8 u16 u32 u64 u128 usize f32 f64 bool char str String Vec Option Result Box
`);

export const C_KEYWORDS = words(`
  auto break case const continue default do else enum extern for goto if inline register restrict
  return signed sizeof static struct switch typedef union unsigned volatile while class namespace
  template typename public private protected virtual override new delete this using try catch throw
  constexpr friend operator explicit mutable noexcept static_cast dynamic_cast reinterpret_cast
`);

export const C_TYPES = words('bool char double float int long short void size_t auto');

export const C_CONSTANTS = words('true false NULL nullptr');

export const CSHARP_KEYWORDS = words(`
  abstract as base break case catch checked class const continue default delegate do else enum event
  explicit extern finally fixed for foreach goto if implicit in interface internal is lock namespace
  new operator out override params private protected public readonly ref return sealed sizeof
  stackalloc static struct switch this throw try typeof unchecked unsafe using virtual volatile while
  async await var get set record init yield
`);

export const CSHARP_TYPES = words(`
  bool byte char decimal double float int long object sbyte short string uint ulong ushort void dynamic
`);

export const NULL_CONSTANTS = words('true false null');

export const NIL_CONSTANTS = words('true false nil');

export const PYTHON_KEYWORDS = words(`
  and as assert async await break class continue def del elif else except finally for from global if
  import in is lambda nonlocal not or pass raise return try while with yield match case
`);

export const PYTHON_TYPES = words('int float str bytes bool list dict set tuple object complex');

export const PYTHON_CONSTANTS = words('True False None');

export const BASH_KEYWORDS = words(`
  if then else elif fi for while until do done case esac function in return export local readonly
  declare unset shift exit select
`);

export const BASH_COMMANDS = words(`
  echo cd ls cat grep sed awk find mkdir rm cp mv chmod chown curl wget git npm npx yarn pnpm node
  python python3 pip docker kubectl brew sudo source touch tar ssh printf test
`);

export const SQL_KEYWORDS = words(`
  select from where and or not insert into values update set delete create table drop alter add join
  left right inner outer full cross on as group by order having limit offset distinct union all is
  in like between exists case when then else end primary key foreign references index view default
  asc desc returning with if replace truncate begin commit rollback grant revoke
`);

export const SQL_TYPES = words(`
  int integer smallint bigint serial varchar char text boolean bool date time timestamp timestamptz
  numeric decimal real float double uuid json jsonb bytea
`);

export const YAML_CONSTANTS = words('true false null yes no on off');
